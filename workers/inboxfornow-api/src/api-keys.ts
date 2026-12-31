import { utcDay } from './rate-limit';
import type { ApiKeyRow, Env } from './types';

export const KEY_IDLE_DAYS = 90;
const GLOBAL = '*';
const GLOBAL_DAILY_INBOXES = 20_000;
const LIVE_INBOXES = 20;

// Naming senders shows the key is for testing an app, so it earns more room. The
// From header can be forged, so a match is a usage limit, not proof of who sent it.
export function limitsFor(senders: string[]) {
  return senders.length > 0
    ? { inboxesPerDay: 200, messagesPerDay: 1000, liveInboxes: LIVE_INBOXES }
    : { inboxesPerDay: 20, messagesPerDay: 100, liveInboxes: LIVE_INBOXES };
}

export async function createKey(env: Env, senders: string[]): Promise<string> {
  const key = `ifn_${toHex(crypto.getRandomValues(new Uint8Array(32)))}`;
  const day = utcDay(Date.now());
  await env.DB.prepare(
    'INSERT INTO api_keys (id, key_hash, allowed_senders, created_day, last_used_day) VALUES (?, ?, ?, ?, ?)',
  ).bind(`key_${crypto.randomUUID()}`, await hashKey(key), JSON.stringify(senders), day, day).run();
  return key;
}

export async function authenticate(request: Request, env: Env): Promise<ApiKeyRow | null> {
  const key = request.headers.get('Authorization')?.match(/^Bearer (ifn_[0-9a-f]{64})$/)?.[1];
  if (!key) return null;
  const row = await env.DB.prepare('SELECT * FROM api_keys WHERE key_hash = ?').bind(await hashKey(key)).first<ApiKeyRow>();
  if (!row) return null;
  const today = utcDay(Date.now());
  if (row.last_used_day !== today) {
    await env.DB.prepare('UPDATE api_keys SET last_used_day = ? WHERE id = ?').bind(today, row.id).run();
  }
  return row;
}

export function sendersOf(key: ApiKeyRow): string[] {
  return JSON.parse(key.allowed_senders) as string[];
}

// Null means the input is not a usable list, which differs from an empty one.
export function parseSenders(input: unknown): string[] | null {
  if (input === undefined) return [];
  if (!Array.isArray(input) || input.length > 5) return null;
  const senders = new Set<string>();
  for (const value of input) {
    if (typeof value !== 'string') return null;
    const domain = value.trim().toLowerCase().replace(/^@/, '');
    if (domain.length > 253 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(domain)) return null;
    senders.add(domain);
  }
  return [...senders];
}

export function senderAllowed(senders: string[], senderDomain: string): boolean {
  return senders.length === 0 || senders.some((domain) => senderDomain === domain || senderDomain.endsWith(`.${domain}`));
}

// The check and the increment are one statement, so parallel tests cannot overshoot.
async function consume(env: Env, keyId: string, column: 'inboxes' | 'messages', limit: number): Promise<boolean> {
  const row = await env.DB.prepare(
    `INSERT INTO api_usage (key_id, day, ${column}) VALUES (?, ?, 1)
     ON CONFLICT (key_id, day) DO UPDATE SET ${column} = ${column} + 1 WHERE ${column} < ? RETURNING ${column}`,
  ).bind(keyId, utcDay(Date.now()), limit).first();
  return row !== null;
}

export async function consumeInbox(env: Env, key: ApiKeyRow): Promise<'ok' | 'key' | 'global'> {
  if (!await consume(env, key.id, 'inboxes', limitsFor(sendersOf(key)).inboxesPerDay)) return 'key';
  return await consume(env, GLOBAL, 'inboxes', GLOBAL_DAILY_INBOXES) ? 'ok' : 'global';
}

export function consumeMessage(env: Env, key: ApiKeyRow): Promise<boolean> {
  return consume(env, key.id, 'messages', limitsFor(sendersOf(key)).messagesPerDay);
}

export async function revokeKey(env: Env, id: string): Promise<void> {
  await env.DB.batch([
    env.DB.prepare('DELETE FROM messages WHERE inbox_id IN (SELECT id FROM inboxes WHERE key_id = ?)').bind(id),
    env.DB.prepare('DELETE FROM inboxes WHERE key_id = ?').bind(id),
    env.DB.prepare('DELETE FROM api_keys WHERE id = ?').bind(id),
  ]);
}

export async function purgeIdleKeys(env: Env, now = Date.now()): Promise<void> {
  const cutoff = utcDay(now - KEY_IDLE_DAYS * 86_400_000);
  await env.DB.prepare('DELETE FROM api_keys WHERE last_used_day < ?').bind(cutoff).run();
  await env.DB.prepare('DELETE FROM api_usage WHERE day < ?').bind(cutoff).run();
}

async function hashKey(key: string): Promise<string> {
  return toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key))));
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
