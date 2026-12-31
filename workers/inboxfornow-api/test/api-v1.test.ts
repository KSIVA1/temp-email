import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTestEnv, incomingEmail } from './helpers';
import worker from '../src/index';

const ctx = {} as ExecutionContext;
const DAY = 86_400_000;

function apiEnv(overrides: Record<string, unknown> = {}) {
  const env = { ...createTestEnv(), DEV_SKIP_TURNSTILE: undefined, API_ENABLED: '1', TURNSTILE_SECRET_KEY: 'secret', ...overrides };
  env.DB.exec("INSERT INTO domains (name, status, pool, added_at) VALUES ('api.test', 'active', 'api', 1), ('web.test', 'active', 'consumer', 1)");
  return env;
}
type TestEnv = ReturnType<typeof apiEnv>;

async function call(env: TestEnv, method: string, path: string, options: { key?: string; body?: unknown; ip?: string } = {}) {
  const response = await worker.fetch(new Request(`https://api.test${path}`, {
    method,
    headers: { ...(options.key ? { Authorization: `Bearer ${options.key}` } : {}), 'cf-connecting-ip': options.ip ?? '192.0.2.1' },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  }), env as any, ctx);
  const text = await response.text();
  return { status: response.status, headers: response.headers, body: text ? JSON.parse(text) : null };
}

function turnstile(success = true) {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ success })));
}

let visitor = 0;
async function newKey(env: TestEnv, allowedSenders?: string[]): Promise<string> {
  turnstile();
  const { status, body } = await call(env, 'POST', '/v1/keys', { body: { turnstileToken: 'ok', allowedSenders }, ip: `198.51.100.${++visitor}` });
  expect(status).toBe(201);
  return body.key;
}

async function newInbox(env: TestEnv, key: string, body: unknown = {}) {
  const res = await call(env, 'POST', '/v1/inboxes', { key, body });
  expect(res.status).toBe(201);
  return res.body as { id: string; address: string; expiresAt: number };
}

async function deliver(env: TestEnv, to: string, from = 'hello@example.com', body = 'Your code is 482910', headers = '') {
  const message = incomingEmail({ to, from, raw: `From: Example <${from}>\r\nSubject: Verify\r\n${headers}\r\n${body}` });
  await worker.email(message, env as any, ctx);
  return message.rejection;
}

function setUsage(env: TestEnv, column: string, count: number) {
  const day = new Date().toISOString().slice(0, 10);
  const id = env.DB.table('api_keys')[0].id;
  return env.DB.exec(`INSERT INTO api_usage (key_id, day, ${column}) VALUES ('${id}', '${day}', ${count}) ON CONFLICT DO UPDATE SET ${column} = ${count}`);
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('switch and keys', () => {
  it('is closed unless switched on, without affecting the web inbox', async () => {
    for (const API_ENABLED of [undefined, '0', 'true']) {
      const env = apiEnv({ API_ENABLED, TURNSTILE_SECRET_KEY: undefined });
      expect((await call(env, 'POST', '/v1/keys', { body: {} })).body.error.code).toBe('api_disabled');
      expect((await call(env, 'POST', '/api/inbox', { body: {} })).status).toBe(201);
    }
  });

  it('never issues a key without a passed bot check', async () => {
    const unconfigured = apiEnv({ TURNSTILE_SECRET_KEY: undefined });
    expect((await call(unconfigured, 'POST', '/v1/keys', { body: {} })).status).toBe(503);
    const env = apiEnv();
    turnstile(false);
    expect((await call(env, 'POST', '/v1/keys', { body: { turnstileToken: 'bad' } })).status).toBe(403);
    expect((await call(env, 'POST', '/v1/keys', { body: {} })).status).toBe(403);
    expect(env.DB.table('api_keys')).toHaveLength(0);
  });

  it('stores only a hash of the key and nothing about the visitor', async () => {
    const env = apiEnv();
    const key = await newKey(env, ['Example.com', '@example.com']);
    expect(key).toMatch(/^ifn_[0-9a-f]{64}$/);
    const stored = JSON.stringify([env.DB.table('api_keys'), env.DB.table('rate_limits')]);
    expect(stored).not.toContain(key.slice(4));
    expect(stored).not.toContain('198.51.100');
    expect(JSON.parse(env.DB.table('api_keys')[0].allowed_senders)).toEqual(['example.com']);
  });

  it('allows three keys per visitor per day, surviving the hourly purge', async () => {
    const env = apiEnv();
    vi.useFakeTimers({ now: Date.parse('2027-01-05T09:00:00Z'), toFake: ['Date'] });
    turnstile();
    const create = () => call(env, 'POST', '/v1/keys', { body: { turnstileToken: 'ok' } });
    const statuses = (await Promise.all([create(), create(), create(), create()])).map((r) => r.status).sort();
    expect(statuses).toEqual([201, 201, 201, 429]);
    vi.setSystemTime(Date.parse('2027-01-05T12:00:00Z'));
    await worker.scheduled({} as ScheduledController, env as any, ctx);
    const blocked = await create();
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get('Retry-After')).toBe(String(12 * 3600));
    vi.setSystemTime(Date.parse('2027-01-06T00:05:00Z'));
    await worker.scheduled({} as ScheduledController, env as any, ctx);
    expect(env.DB.table('rate_limits')).toHaveLength(0);
    expect((await create()).status).toBe(201);
  });

  it('rejects sender lists that are not domains', async () => {
    const env = apiEnv();
    turnstile();
    for (const allowedSenders of ['example.com', ['localhost'], ['a b.com'], [1], ['*.example.com'], Array(6).fill('example.com')]) {
      expect((await call(env, 'POST', '/v1/keys', { body: { turnstileToken: 'ok', allowedSenders } })).status).toBe(400);
    }
  });

  it('refuses missing, malformed, unknown and revoked keys', async () => {
    const env = apiEnv();
    const key = await newKey(env);
    const inbox = await newInbox(env, key);
    await deliver(env, inbox.address);
    for (const bad of [undefined, 'nope', `ifn_${'0'.repeat(64)}`]) {
      expect((await call(env, 'GET', '/v1/usage', { key: bad })).status).toBe(401);
    }
    expect((await call(env, 'DELETE', '/v1/key', { key })).status).toBe(204);
    expect((await call(env, 'GET', '/v1/usage', { key })).status).toBe(401);
    expect(env.DB.table('inboxes')).toHaveLength(0);
    expect(env.DB.table('messages')).toHaveLength(0);
  });

  it('removes keys unused for 90 days and keeps active ones', async () => {
    const env = apiEnv();
    const key = await newKey(env);
    vi.useFakeTimers({ now: Date.now() + 80 * DAY, toFake: ['Date'] });
    expect((await call(env, 'GET', '/v1/usage', { key })).status).toBe(200);
    vi.setSystemTime(Date.now() + 80 * DAY);
    await worker.scheduled({} as ScheduledController, env as any, ctx);
    expect(env.DB.table('api_keys')).toHaveLength(1);
    vi.setSystemTime(Date.now() + 11 * DAY);
    await worker.scheduled({} as ScheduledController, env as any, ctx);
    expect(env.DB.table('api_keys')).toHaveLength(0);
  });

  it('applies the per-key request limiter', async () => {
    const env = apiEnv({ API_RATE_LIMITER: { limit: async () => ({ success: false }) } });
    const res = await call(env, 'GET', '/v1/usage', { key: await newKey(env) });
    expect([res.status, res.headers.get('Retry-After')]).toEqual([429, '60']);
  });
});

describe('isolation', () => {
  it('hides an inbox from other keys and from the web routes', async () => {
    const env = apiEnv();
    const owner = await newKey(env);
    const other = await newKey(env);
    const { id, address } = await newInbox(env, owner);
    await deliver(env, address);
    const messageId = env.DB.table('messages')[0].id;

    for (const [method, path] of [['GET', `/v1/inboxes/${id}/messages`], ['GET', `/v1/inboxes/${id}/messages/wait?timeout=0`], ['DELETE', `/v1/inboxes/${id}`]]) {
      expect((await call(env, method, path, { key: other })).status).toBe(404);
    }
    expect((await call(env, 'GET', `/api/inbox/${id}`)).status).toBe(404);
    expect((await call(env, 'GET', `/api/inbox/${id}/messages`)).status).toBe(404);
    expect((await call(env, 'POST', `/api/inbox/${id}/extend`, { body: { seconds: 600 } })).status).toBe(404);
    await call(env, 'DELETE', `/api/inbox/${id}/messages/${messageId}`);
    await call(env, 'DELETE', `/api/inbox/${id}`);
    expect((await call(env, 'GET', `/v1/inboxes/${id}/messages`, { key: owner })).body.messages).toHaveLength(1);

    expect((await call(env, 'DELETE', `/v1/inboxes/${id}`, { key: owner })).status).toBe(204);
    expect(env.DB.table('messages')).toHaveLength(0);
  });

  it('hides web inboxes from keys', async () => {
    const env = apiEnv({ TURNSTILE_SECRET_KEY: undefined });
    const web = await call(env, 'POST', '/api/inbox', { body: {} });
    env.TURNSTILE_SECRET_KEY = 'secret';
    expect((await call(env, 'GET', `/v1/inboxes/${web.body.id}/messages`, { key: await newKey(env) })).status).toBe(404);
  });

  it('never mixes the two domain pools', async () => {
    const env = apiEnv();
    const key = await newKey(env);
    for (let i = 0; i < 10; i++) expect((await newInbox(env, key)).address).toMatch(/@api\.test$/);
    env.TURNSTILE_SECRET_KEY = undefined as any;
    for (let i = 0; i < 10; i++) expect((await call(env, 'POST', '/api/inbox', { body: {} })).body.address).toMatch(/@web\.test$/);
    expect((await call(env, 'GET', '/api/domains/active')).body.domains).toEqual(['web.test']);
    await env.DB.exec("UPDATE domains SET status = 'burned' WHERE pool = 'api'");
    expect((await call(env, 'POST', '/v1/inboxes', { key })).body.error.code).toBe('no_domain');
  });

  it('leaves API mail out of the public mail counts', async () => {
    const env = apiEnv();
    const { address } = await newInbox(env, await newKey(env));
    await deliver(env, address);
    expect(await deliver(env, 'nobody@api.test')).toMatch(/not found/i);
    expect(env.DB.table('mail_daily')).toHaveLength(0);
    await deliver(env, 'nobody@web.test');
    expect(env.DB.table('mail_daily')).toHaveLength(1);
  });
});

describe('limits', () => {
  it('validates the lifetime', async () => {
    const env = apiEnv();
    const key = await newKey(env);
    for (const ttlSeconds of [59, 86_401, 60.5, '600', null]) {
      expect((await call(env, 'POST', '/v1/inboxes', { key, body: { ttlSeconds } })).status).toBe(400);
    }
    const { expiresAt } = await newInbox(env, key);
    expect(Math.abs(expiresAt - Date.now() - 3_600_000)).toBeLessThan(5000);
  });

  it('caps live inboxes, even in parallel, and frees room on delete', async () => {
    const env = apiEnv();
    const key = await newKey(env, ['example.com']);
    const results = await Promise.all(Array.from({ length: 30 }, () => call(env, 'POST', '/v1/inboxes', { key })));
    expect(results.filter((r) => r.status === 201)).toHaveLength(20);
    expect(results.find((r) => r.status === 429)!.body.error.code).toBe('live_inbox_limit');
    const before = env.DB.table('api_usage').find((row) => row.key_id !== '*')!.inboxes;
    await call(env, 'POST', '/v1/inboxes', { key });
    expect(env.DB.table('api_usage').find((row) => row.key_id !== '*')!.inboxes).toBe(before);
    await call(env, 'DELETE', `/v1/inboxes/${results.find((r) => r.status === 201)!.body.id}`, { key });
    await newInbox(env, key);
  });

  it.each([[undefined, 20], [['example.com'], 200]])('enforces daily inboxes with senders %j at %i', async (senders, limit) => {
    const env = apiEnv();
    const key = await newKey(env, senders);
    await setUsage(env, 'inboxes', limit - 1);
    await newInbox(env, key);
    const blocked = await call(env, 'POST', '/v1/inboxes', { key });
    expect(blocked.body.error.code).toBe('daily_inbox_limit');
    expect(Number(blocked.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect((await call(env, 'GET', '/v1/usage', { key })).body).toMatchObject({ limits: { inboxesPerDay: limit }, today: { inboxes: limit }, liveInboxes: 1 });
  });

  it.each([[undefined, 100], [['example.com'], 1000]])('enforces daily messages with senders %j at %i', async (senders, limit) => {
    const env = apiEnv();
    const key = await newKey(env, senders);
    const { id, address } = await newInbox(env, key);
    await setUsage(env, 'messages', limit - 1);
    expect(await deliver(env, address)).toBeNull();
    expect(await deliver(env, address)).toMatch(/limit/i);
    const list = await call(env, 'GET', `/v1/inboxes/${id}/messages`, { key });
    expect(list.body.messages).toHaveLength(1);
    expect(list.body.refused.reason).toBe('daily_message_limit');
  });

  it('keeps the sender list once the higher daily limit has been used', async () => {
    const env = apiEnv();
    const key = await newKey(env, ['example.com']);
    const clear = () => call(env, 'PATCH', '/v1/key', { key, body: { allowedSenders: [] } });
    await setUsage(env, 'inboxes', 21);
    expect((await clear()).body.error.code).toBe('sender_list_required');
    expect((await call(env, 'PATCH', '/v1/key', { key, body: { allowedSenders: ['example.org'] } })).status).toBe(200);
    await setUsage(env, 'inboxes', 20);
    expect((await clear()).status).toBe(200);
  });

  it('stops at the global cap', async () => {
    const env = apiEnv();
    const key = await newKey(env);
    await env.DB.exec(`INSERT INTO api_usage (key_id, day, inboxes) VALUES ('*', '${new Date().toISOString().slice(0, 10)}', 20000)`);
    expect((await call(env, 'POST', '/v1/inboxes', { key })).body.error.code).toBe('capacity');
  });
});

describe('messages', () => {
  it('accepts listed senders and subdomains, and explains a refusal', async () => {
    const env = apiEnv();
    const key = await newKey(env, ['example.com']);
    const { id, address } = await newInbox(env, key);
    expect(await deliver(env, address, 'a@notexample.com')).toMatch(/not allowed/i);
    const waited = await call(env, 'GET', `/v1/inboxes/${id}/messages/wait?timeout=0`, { key });
    expect(waited.body).toEqual({ message: null, refused: { reason: 'sender_not_allowed', senderDomain: 'notexample.com' } });

    await call(env, 'PATCH', '/v1/key', { key, body: { allowedSenders: ['example.com', 'notexample.com'] } });
    expect(await deliver(env, address, 'a@notexample.com')).toBeNull();
    expect(await deliver(env, address, 'a@mail.example.com')).toBeNull();
    expect((await call(env, 'PATCH', '/v1/key', { key, body: {} })).status).toBe(400);
  });

  it('returns the message as sent, with original links', async () => {
    const env = apiEnv();
    const key = await newKey(env);
    const { id, address } = await newInbox(env, key);
    const html = '<style>p{}</style><p>Your code is <b>482910</b></p><a class="b" href="https://app.example.com/verify?a=1&amp;b=2">Verify</a><a href="mailto:x@example.com">Mail</a>';
    await deliver(env, address, 'hello@example.com', html, 'Content-Type: text/html\r\n');
    const [message] = (await call(env, 'GET', `/v1/inboxes/${id}/messages`, { key })).body.messages;
    expect(message).toMatchObject({
      from: { name: 'Example', email: 'hello@example.com' }, subject: 'Verify', otp: '482910',
      links: ['https://app.example.com/verify?a=1&b=2'],
    });
    expect(message.html.trim()).toBe(html);
    expect(message.text).toContain('Your code is 482910');
    expect(message.text).not.toContain('p{}');
  });

  it('waits for a message, then for the one after it', async () => {
    const env = apiEnv();
    const key = await newKey(env);
    const { id, address } = await newInbox(env, key);
    const waiting = call(env, 'GET', `/v1/inboxes/${id}/messages/wait?timeout=5`, { key });
    setTimeout(() => void deliver(env, address, 'one@example.com'), 100);
    const first = (await waiting).body.message;
    expect(first.from.email).toBe('one@example.com');
    const next = `/v1/inboxes/${id}/messages/wait?timeout=0&after=${first.id}`;
    expect((await call(env, 'GET', next, { key })).body.message).toBeNull();
    await deliver(env, address, 'two@example.com');
    await deliver(env, address, 'three@example.com');
    expect((await call(env, 'GET', next, { key })).body.message.from.email).toBe('two@example.com');
    for (const query of ['timeout=26', 'timeout=-1', 'timeout=x', 'after=msg_other']) {
      expect((await call(env, 'GET', `/v1/inboxes/${id}/messages/wait?${query}`, { key })).status).toBe(400);
    }
  });

  it('refuses oversized mail and stops serving expired inboxes', async () => {
    const env = apiEnv();
    const key = await newKey(env);
    const { id, address } = await newInbox(env, key, { ttlSeconds: 60 });
    expect(await deliver(env, address, 'a@example.com', 'x'.repeat(1_600_000))).toMatch(/too large/i);
    vi.useFakeTimers({ now: Date.now() + 61_000, toFake: ['Date'] });
    expect((await call(env, 'GET', `/v1/inboxes/${id}/messages`, { key })).status).toBe(404);
    expect(await deliver(env, address)).toMatch(/expired/i);
  });
});
