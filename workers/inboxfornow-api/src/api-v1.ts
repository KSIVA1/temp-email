import { generateLocal } from './address';
import { authenticate, consumeInbox, createKey, limitsFor, parseSenders, revokeKey, sendersOf } from './api-keys';
import { pickActiveDomain } from './domains';
import { rateLimitKey, takeDaily, utcDay } from './rate-limit';
import { verifyTurnstile } from './turnstile';
import type { ApiKeyRow, Env, InboxRow, MessageRow } from './types';

const DEFAULT_TTL_SECONDS = 3600;
const MIN_TTL_SECONDS = 60;
const MAX_TTL_SECONDS = 86_400;
const MAX_WAIT_SECONDS = 25;
const KEYS_PER_VISITOR_PER_DAY = 3;

class ApiProblem extends Error {
  constructor(readonly status: number, readonly code: string, message: string, readonly retryAfter?: number) {
    super(message);
  }
}

export async function handleV1(request: Request, env: Env, cors: HeadersInit): Promise<Response> {
  try {
    return await route(request, env, cors);
  } catch (error) {
    if (!(error instanceof ApiProblem)) {
      console.log(JSON.stringify({ event: 'api-v1-error', error: error instanceof Error ? error.message : String(error) }));
    }
    const problem = error instanceof ApiProblem ? error : new ApiProblem(500, 'internal_error', 'Something went wrong. Try again.');
    const headers: Record<string, string> = problem.retryAfter ? { 'Retry-After': String(problem.retryAfter) } : {};
    return reply({ error: { code: problem.code, message: problem.message } }, problem.status, { ...cors as Record<string, string>, ...headers });
  }
}

async function route(request: Request, env: Env, cors: HeadersInit): Promise<Response> {
  if (env.API_ENABLED !== '1') throw new ApiProblem(503, 'api_disabled', 'The API is not available right now.');
  const url = new URL(request.url);
  const at = `${request.method} ${url.pathname}`;

  if (at === 'POST /v1/keys') return issueKey(request, env, cors);

  const key = await authenticate(request, env);
  if (!key) throw new ApiProblem(401, 'invalid_key', 'Send a valid key as "Authorization: Bearer ifn_...".');
  if (env.API_RATE_LIMITER && !(await env.API_RATE_LIMITER.limit({ key: key.id })).success) {
    throw new ApiProblem(429, 'too_many_requests', 'Too many requests. Wait a minute, then retry.', 60);
  }

  if (at === 'GET /v1/usage') return usage(key, env, cors);
  if (at === 'PATCH /v1/key') return updateKey(request, key, env, cors);
  if (at === 'DELETE /v1/key') {
    await revokeKey(env, key.id);
    return new Response(null, { status: 204, headers: cors });
  }
  if (at === 'POST /v1/inboxes') return createInbox(request, key, env, cors);

  const match = url.pathname.match(/^\/v1\/inboxes\/([^/]+)(\/messages(?:\/wait)?)?$/);
  if (match) {
    const [, id, resource] = match;
    const inbox = await ownedInbox(id, key, env);
    if (!resource && request.method === 'DELETE') {
      await env.DB.batch([
        env.DB.prepare('DELETE FROM messages WHERE inbox_id = ?').bind(inbox.id),
        env.DB.prepare('DELETE FROM inboxes WHERE id = ?').bind(inbox.id),
      ]);
      return new Response(null, { status: 204, headers: cors });
    }
    if (resource === '/messages' && request.method === 'GET') {
      const messages = await messagesAfter(inbox.id, null, 100, env);
      return reply({ messages: messages.map(present), refused: refusal(inbox) }, 200, cors);
    }
    if (resource === '/messages/wait' && request.method === 'GET') return waitForMessage(url, inbox, key, env, cors);
  }
  throw new ApiProblem(404, 'not_found', 'No such endpoint.');
}

async function issueKey(request: Request, env: Env, cors: HeadersInit): Promise<Response> {
  // Unlike the web inbox, keys are never issued without a working bot check.
  if (!env.TURNSTILE_SECRET_KEY) throw new ApiProblem(503, 'keys_unavailable', 'New keys are not available right now.');
  const body = await readJson(request);
  const senders = requireSenders(body.allowedSenders);
  if (!await verifyTurnstile(request, typeof body.turnstileToken === 'string' ? body.turnstileToken : undefined, env)) {
    throw new ApiProblem(403, 'bot_check_failed', 'The bot check did not pass. Reload the page and try again.');
  }
  if (!await takeDaily(env, await rateLimitKey(request, env), KEYS_PER_VISITOR_PER_DAY)) {
    throw new ApiProblem(429, 'key_limit', `You can create ${KEYS_PER_VISITOR_PER_DAY} keys a day.`, secondsToMidnight());
  }
  return reply({ key: await createKey(env, senders), allowedSenders: senders, limits: limitsFor(senders) }, 201, cors);
}

async function updateKey(request: Request, key: ApiKeyRow, env: Env, cors: HeadersInit): Promise<Response> {
  const body = await readJson(request);
  if (body.allowedSenders === undefined) throw new ApiProblem(400, 'invalid_request', 'Send allowedSenders as a list of domains.');
  const senders = requireSenders(body.allowedSenders);
  // Otherwise a key could create inboxes at the higher limit, then open them to any sender.
  const updated = await env.DB.prepare(
    `UPDATE api_keys SET allowed_senders = ? WHERE id = ? AND (? > 0 OR NOT EXISTS (
       SELECT 1 FROM api_usage WHERE key_id = ? AND day = ? AND inboxes > ?)) RETURNING id`,
  ).bind(JSON.stringify(senders), key.id, senders.length, key.id, utcDay(Date.now()), limitsFor([]).inboxesPerDay).first();
  if (!updated) {
    throw new ApiProblem(409, 'sender_list_required', 'This key has used more inboxes today than a key without a sender list may. Clear the list tomorrow.', secondsToMidnight());
  }
  return reply({ allowedSenders: senders, limits: limitsFor(senders) }, 200, cors);
}

async function usage(key: ApiKeyRow, env: Env, cors: HeadersInit): Promise<Response> {
  const today = await env.DB.prepare('SELECT inboxes, messages FROM api_usage WHERE key_id = ? AND day = ?')
    .bind(key.id, utcDay(Date.now())).first<{ inboxes: number; messages: number }>();
  const senders = sendersOf(key);
  return reply({
    allowedSenders: senders,
    limits: limitsFor(senders),
    today: { inboxes: today?.inboxes ?? 0, messages: today?.messages ?? 0 },
    liveInboxes: await liveCount(key.id, env),
    resetsInSeconds: secondsToMidnight(),
  }, 200, cors);
}

async function createInbox(request: Request, key: ApiKeyRow, env: Env, cors: HeadersInit): Promise<Response> {
  const { ttlSeconds = DEFAULT_TTL_SECONDS } = await readJson(request);
  if (typeof ttlSeconds !== 'number' || !Number.isInteger(ttlSeconds) || ttlSeconds < MIN_TTL_SECONDS || ttlSeconds > MAX_TTL_SECONDS) {
    throw new ApiProblem(400, 'invalid_request', `ttlSeconds must be a whole number from ${MIN_TTL_SECONDS} to ${MAX_TTL_SECONDS}.`);
  }
  const domain = await pickActiveDomain(env, 'api');
  if (!domain) throw new ApiProblem(503, 'no_domain', 'No receiving domain is available right now.');

  const limits = limitsFor(sendersOf(key));
  const tooManyLive = () => new ApiProblem(429, 'live_inbox_limit', `This key already has ${limits.liveInboxes} live inboxes. Delete some or let them expire.`, 10);
  // Checked first so that a full key does not spend its daily allowance on retries.
  if (await liveCount(key.id, env) >= limits.liveInboxes) throw tooManyLive();

  const allowance = await consumeInbox(env, key);
  if (allowance === 'key') {
    const hint = sendersOf(key).length === 0 ? ' List the domains that send your mail to raise it.' : '';
    throw new ApiProblem(429, 'daily_inbox_limit', `This key has used its ${limits.inboxesPerDay} inboxes for today.${hint}`, secondsToMidnight());
  }
  if (allowance === 'global') throw new ApiProblem(503, 'capacity', 'The API has reached its capacity for today.', secondsToMidnight());

  const now = Date.now();
  const expiresAt = now + ttlSeconds * 1000;
  for (let attempt = 0; attempt < 5; attempt++) {
    const id = `inb_${crypto.randomUUID()}`;
    const localPart = generateLocal();
    try {
      // The count is part of the insert so parallel requests cannot pass it together.
      const row = await env.DB.prepare(
        `INSERT INTO inboxes (id, local_part, domain, created_at, expires_at, key_id)
         SELECT ?, ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM inboxes WHERE key_id = ? AND expires_at > ?) < ? RETURNING id`,
      ).bind(id, localPart, domain.name, now, expiresAt, key.id, key.id, now, limits.liveInboxes).first();
      if (!row) throw tooManyLive();
      return reply({ id, address: `${localPart}@${domain.name}`, expiresAt }, 201, cors);
    } catch (error) {
      if (!/unique/i.test(error instanceof Error ? error.message : '')) throw error;
    }
  }
  throw new ApiProblem(503, 'no_address', 'Could not find a free address. Try again.');
}

async function waitForMessage(url: URL, inbox: InboxRow, key: ApiKeyRow, env: Env, cors: HeadersInit): Promise<Response> {
  const timeout = Number(url.searchParams.get('timeout') ?? MAX_WAIT_SECONDS);
  if (!Number.isInteger(timeout) || timeout < 0 || timeout > MAX_WAIT_SECONDS) {
    throw new ApiProblem(400, 'invalid_request', `timeout must be a whole number from 0 to ${MAX_WAIT_SECONDS}.`);
  }
  const after = url.searchParams.get('after');
  if (after && !await env.DB.prepare('SELECT 1 FROM messages WHERE id = ? AND inbox_id = ?').bind(after, inbox.id).first()) {
    throw new ApiProblem(400, 'invalid_request', 'after must be the id of a message in this inbox.');
  }
  const deadline = Date.now() + timeout * 1000;
  for (;;) {
    const [message] = await messagesAfter(inbox.id, after, 1, env);
    if (message) return reply({ message: present(message), refused: null }, 200, cors);
    const left = deadline - Date.now();
    if (left <= 0) break;
    await new Promise((resolve) => setTimeout(resolve, Math.min(left, 1000)));
  }
  // Says why nothing came, when the reason was ours.
  return reply({ message: null, refused: refusal(await ownedInbox(inbox.id, key, env)) }, 200, cors);
}

// rowid is arrival order, which timestamps are not when two messages share a millisecond.
async function messagesAfter(inboxId: string, after: string | null, limit: number, env: Env): Promise<MessageRow[]> {
  const rows = await env.DB.prepare(
    `SELECT * FROM messages WHERE inbox_id = ? AND expires_at > ?
     AND rowid > COALESCE((SELECT rowid FROM messages WHERE id = ?), 0) ORDER BY rowid LIMIT ?`,
  ).bind(inboxId, Date.now(), after ?? '', limit).all<MessageRow>();
  return rows.results;
}

// Another key's inbox and a missing one look the same from outside.
async function ownedInbox(id: string, key: ApiKeyRow, env: Env): Promise<InboxRow> {
  const inbox = await env.DB.prepare('SELECT * FROM inboxes WHERE id = ? AND key_id = ? AND expires_at > ?')
    .bind(id, key.id, Date.now()).first<InboxRow>();
  if (!inbox) throw new ApiProblem(404, 'inbox_not_found', 'That inbox does not exist, has expired, or belongs to another key.');
  return inbox;
}

async function liveCount(keyId: string, env: Env): Promise<number> {
  const row = await env.DB.prepare('SELECT COUNT(*) AS count FROM inboxes WHERE key_id = ? AND expires_at > ?')
    .bind(keyId, Date.now()).first<{ count: number }>();
  return row?.count ?? 0;
}

function present(row: MessageRow) {
  return {
    id: row.id,
    from: { name: row.from_name, email: row.from_email },
    subject: row.subject,
    text: row.body_text ?? '',
    html: row.body_html,
    otp: row.otp,
    links: JSON.parse(row.links ?? '[]') as string[],
    receivedAt: row.received_at,
  };
}

function refusal(inbox: InboxRow) {
  return inbox.refused_reason ? { reason: inbox.refused_reason, senderDomain: inbox.refused_sender } : null;
}

function requireSenders(input: unknown): string[] {
  const senders = parseSenders(input);
  if (!senders) throw new ApiProblem(400, 'invalid_request', 'allowedSenders must list up to 5 domains, such as "example.com".');
  return senders;
}

async function readJson(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (!text) return {};
  try {
    const body: unknown = JSON.parse(text);
    if (body && typeof body === 'object' && !Array.isArray(body)) return body as Record<string, unknown>;
  } catch { /* Reported below. */ }
  throw new ApiProblem(400, 'invalid_request', 'The request body must be a JSON object.');
}

function secondsToMidnight(now = Date.now()): number {
  return Math.ceil((86_400_000 - now % 86_400_000) / 1000);
}

function reply(body: unknown, status: number, headers: HeadersInit): Response {
  return Response.json(body, { status, headers: { ...headers as Record<string, string>, 'Cache-Control': 'no-store' } });
}
