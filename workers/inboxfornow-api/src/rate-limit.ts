import type { Env } from './types';

const HOUR_MS = 3_600_000;

export function hourlyWindowStart(now: number): number {
  return Math.floor(now / HOUR_MS) * HOUR_MS;
}

export function utcDay(now: number): string {
  return new Date(now).toISOString().slice(0, 10);
}

// The limiter needs to recognise a repeat visitor for an hour, not to know who
// they are. The IP is only ever an HMAC input and is never stored or logged.
export async function rateLimitKey(request: Request, env: Env, now = Date.now()): Promise<string> {
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || 'unknown';
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(await dailySalt(env, utcDay(now))), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const digest = await crypto.subtle.sign('HMAC', key, encoder.encode(ip));
  return `inbox:${toHex(new Uint8Array(digest))}`;
}

// Counts one use of a visitor's daily allowance, in a single statement so that
// simultaneous requests cannot both take the last one.
export async function takeDaily(env: Env, visitorKey: string, limit: number, now = Date.now()): Promise<boolean> {
  const row = await env.DB.prepare(
    `INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1)
     ON CONFLICT (key) DO UPDATE SET count = CASE WHEN window_start = excluded.window_start THEN count + 1 ELSE 1 END, window_start = excluded.window_start
     RETURNING count`,
  ).bind(`daily:${visitorKey}`, Date.parse(utcDay(now))).first<{ count: number }>();
  return !!row && row.count <= limit;
}

// Drops finished windows and previous salts, after which old keys cannot be recomputed.
export async function purgeRateLimits(env: Env, now = Date.now()): Promise<void> {
  await env.DB.prepare("DELETE FROM rate_limits WHERE window_start < ? AND key NOT LIKE 'daily:%'").bind(hourlyWindowStart(now)).run();
  await env.DB.prepare('DELETE FROM rate_limits WHERE window_start < ?').bind(Date.parse(utcDay(now))).run();
  await env.DB.prepare('DELETE FROM rate_limit_salts WHERE day < ?').bind(utcDay(now)).run();
}

async function dailySalt(env: Env, day: string): Promise<string> {
  const read = () => env.DB.prepare('SELECT salt FROM rate_limit_salts WHERE day = ?').bind(day).first<{ salt: string }>();
  const existing = await read();
  if (existing) return existing.salt;
  const salt = toHex(crypto.getRandomValues(new Uint8Array(32)));
  await env.DB.prepare('INSERT OR IGNORE INTO rate_limit_salts (day, salt) VALUES (?, ?)').bind(day, salt).run();
  // A concurrent request may have won the insert; everyone must use the stored salt.
  return (await read())?.salt ?? salt;
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
