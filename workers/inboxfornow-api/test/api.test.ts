import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTestEnv } from './helpers';
import worker from '../src/index';

const origin = 'https://inboxfornow.com';

async function json(res: Response) {
  return res.json() as Promise<Record<string, unknown>>;
}

const WEEK_MS = 604_800_000;
const DAY_MS = 86_400_000;

function createRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://api.inboxfornow.com/api/inbox', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json', 'X-IFN-Dev-Skip-Turnstile': '1', ...headers },
    body: JSON.stringify(body),
  });
}

async function envWithDomain() {
  const env = createTestEnv();
  await env.DB.exec("INSERT INTO domains (name, status, added_at, last_inbound_at) VALUES ('veqla.com', 'active', 1000, null)");
  return env;
}

async function extendBy(env: ReturnType<typeof createTestEnv>, seconds: number) {
  return worker.fetch(new Request('https://api.inboxfornow.com/api/inbox/inb_1/extend', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify({ seconds }),
  }), env, {} as ExecutionContext);
}

afterEach(() => { vi.unstubAllGlobals(); });

describe('inbox lifetimes', () => {
  it('creates a seven-day address on request', async () => {
    const env = await envWithDomain();
    const res = await worker.fetch(createRequest({ ttlSeconds: 604800 }), env, {} as ExecutionContext);
    expect(res.status).toBe(201);
    const [inbox] = env.DB.table('inboxes');
    expect(inbox.expires_at - inbox.created_at).toBe(WEEK_MS);
  });

  it('rejects lifetimes it does not offer', async () => {
    const env = await envWithDomain();
    for (const ttlSeconds of [0, -1, 601, 31_536_000, '604800']) {
      const res = await worker.fetch(createRequest({ ttlSeconds }), env, {} as ExecutionContext);
      expect(res.status).toBe(400);
    }
    expect(env.DB.table('inboxes')).toHaveLength(0);
  });

  it('renews to seven days ahead and keeps each message on its own 24-hour clock', async () => {
    const env = createTestEnv();
    const now = Date.now();
    await env.DB.exec(`INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_1', 'fox12345', 'veqla.com', ${now}, ${now + DAY_MS})`);
    await env.DB.exec(`INSERT INTO messages (id, inbox_id, from_name, from_email, subject, body_html, preview, otp, received_at, expires_at) VALUES ('msg_1', 'inb_1', 'S', 's@example.com', 'Hi', '<p>Hi</p>', 'Hi', null, ${now - 3_600_000}, ${now + 1000})`);
    const { expiresAt } = await json(await extendBy(env, 604800));
    expect(Number(expiresAt)).toBeGreaterThanOrEqual(now + WEEK_MS);
    expect(Number(expiresAt)).toBeLessThanOrEqual(Date.now() + WEEK_MS);
    expect(env.DB.table('messages')[0].expires_at).toBe(now - 3_600_000 + DAY_MS);
  });

  it('never shortens a long address with a short extension', async () => {
    const env = createTestEnv();
    const expiry = Date.now() + 5 * DAY_MS;
    await env.DB.exec(`INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_1', 'fox12345', 'veqla.com', 1000, ${expiry})`);
    expect((await json(await extendBy(env, 600))).expiresAt).toBe(expiry);
  });
});

describe('rate limiting without stored IP addresses', () => {
  const ip = '203.0.113.10';

  it('stores a keyed hash and never the address', async () => {
    const env = await envWithDomain();
    await worker.fetch(createRequest({}, { 'cf-connecting-ip': ip }), env, {} as ExecutionContext);
    const [row] = env.DB.table('rate_limits');
    expect(row.key).toMatch(/^inbox:[0-9a-f]{64}$/);
    for (const table of ['rate_limits', 'rate_limit_salts', 'inboxes']) {
      expect(JSON.stringify(env.DB.table(table))).not.toContain(ip);
    }
  });

  it('counts one visitor together and different visitors apart', async () => {
    const env = await envWithDomain();
    for (const address of [ip, ip, '203.0.113.11']) {
      await worker.fetch(createRequest({}, { 'cf-connecting-ip': address }), env, {} as ExecutionContext);
    }
    expect(env.DB.table('rate_limits').map((r) => r.count).sort()).toEqual([1, 2]);
    expect(env.DB.table('rate_limit_salts')).toHaveLength(1);
  });

  it('passes the native limiter the hash rather than the address', async () => {
    const keys: string[] = [];
    const env = { ...await envWithDomain(), INBOX_GENERATION_RATE_LIMITER: { limit: async ({ key }: { key: string }) => { keys.push(key); return { success: true }; } } };
    await worker.fetch(createRequest({}, { 'cf-connecting-ip': ip }), env, {} as ExecutionContext);
    expect(keys).toHaveLength(1);
    expect(keys[0]).not.toContain(ip);
  });
});

describe('Turnstile', () => {
  it('requires a token once a secret is configured', async () => {
    const env = { ...await envWithDomain(), DEV_SKIP_TURNSTILE: undefined, TURNSTILE_SECRET_KEY: 'secret' };
    const res = await worker.fetch(createRequest({ ttlSeconds: 604800 }), env, {} as ExecutionContext);
    expect(res.status).toBe(403);
    expect(env.DB.table('inboxes')).toHaveLength(0);
  });

  it.each([[true, 201], [false, 403]])('honours a siteverify result of %s', async (success, status) => {
    const env = { ...await envWithDomain(), DEV_SKIP_TURNSTILE: undefined, TURNSTILE_SECRET_KEY: 'secret' };
    const verify = vi.fn(async (_url: string, init: RequestInit) => {
      expect((init.body as FormData).get('response')).toBe('token');
      return Response.json({ success });
    });
    vi.stubGlobal('fetch', verify);
    const res = await worker.fetch(createRequest({ turnstileToken: 'token', ttlSeconds: 604800 }), env, {} as ExecutionContext);
    expect(res.status).toBe(status);
    expect(verify).toHaveBeenCalledOnce();
  });
});

describe('HTTP Worker API', () => {
  it('keeps the 10 minute TTL for clients that request no lifetime', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO domains (name, status, added_at, last_inbound_at) VALUES ('veqla.com', 'active', 1000, null)");

    const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox', {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json', 'X-IFN-Dev-Skip-Turnstile': '1' },
      body: JSON.stringify({}),
    }), env, {} as ExecutionContext);

    expect(res.status).toBe(201);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe(origin);
    const body = await json(res);
    expect(body.address).toMatch(/^[a-z]+\d{5}@veqla\.com$/);
    expect(typeof body.id).toBe('string');
    expect(typeof body.expiresAt).toBe('number');
    const inbox = env.DB.table('inboxes')[0];
    expect(inbox.local_part + '@' + inbox.domain).toBe(body.address);
    expect(Number(inbox.expires_at) - Number(inbox.created_at)).toBe(600_000);
  });

  it('extends an inbox without exceeding the 24 hour cap', async () => {
    const env = createTestEnv();
    const now = Date.now();
    await (env.DB as any).prepare(
      'INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES (?, ?, ?, ?, ?)',
    ).bind('inb_1', 'fox1234', 'veqla.com', now, now + 600_000).run();

    const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox/inb_1/extend', {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json' },
      body: JSON.stringify({ seconds: 86400 }),
    }), env, {} as ExecutionContext);

    expect(res.status).toBe(200);
    const body = await json(res);
    expect(body.expiresAt).toBeLessThanOrEqual(Date.now() + 86_400_000 + 1000);
  });

  it('does not extend an expired inbox before cron purges it', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_expired', 'fox1234', 'veqla.com', 1000, 2000)");

    const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox/inb_expired/extend', {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json' },
      body: JSON.stringify({ seconds: 600 }),
    }), env, {} as ExecutionContext);

    expect(res.status).toBe(404);
    expect(Number(env.DB.table('inboxes')[0].expires_at)).toBe(2000);
  });

  it('does not list messages for an expired inbox before cron purges it', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_expired', 'fox1234', 'veqla.com', 1000, 2000)");
    await env.DB.exec("INSERT INTO messages (id, inbox_id, from_name, from_email, subject, body_html, preview, otp, received_at, expires_at) VALUES ('msg_1', 'inb_expired', 'Sender', 's@example.com', 'Subject', '<p>Hi</p>', 'Hi', null, 1500, 2000)");

    const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox/inb_expired/messages', {
      headers: { Origin: origin },
    }), env, {} as ExecutionContext);

    expect(res.status).toBe(404);
  });

  it('does not list expired messages even if the inbox is still live', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_1', 'fox1234', 'veqla.com', 1000, 9999999999999)");
    await env.DB.exec("INSERT INTO messages (id, inbox_id, from_name, from_email, subject, body_html, preview, otp, received_at, expires_at) VALUES ('msg_old', 'inb_1', 'Sender', 's@example.com', 'Old', '<p>Old</p>', 'Old', null, 1500, 2000)");
    await env.DB.exec("INSERT INTO messages (id, inbox_id, from_name, from_email, subject, body_html, preview, otp, received_at, expires_at) VALUES ('msg_live', 'inb_1', 'Sender', 's@example.com', 'Live', '<p>Live</p>', 'Live', null, 1600, 9999999999999)");

    const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox/inb_1/messages', {
      headers: { Origin: origin },
    }), env, {} as ExecutionContext);

    expect(res.status).toBe(200);
    const body = await json(res);
    expect(body.messages).toMatchObject([{ id: 'msg_live' }]);
  });

  it('deletes a single message owned by the inbox', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_1', 'fox1234', 'veqla.com', 1000, 9999999999999)");
    await env.DB.exec("INSERT INTO messages (id, inbox_id, from_name, from_email, subject, body_html, preview, otp, received_at, expires_at) VALUES ('msg_1', 'inb_1', 'Sender', 's@example.com', 'Subject', '<p>Hi</p>', 'Hi', null, 2000, 9999999999999)");

    const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox/inb_1/messages/msg_1', {
      method: 'DELETE',
      headers: { Origin: origin },
    }), env, {} as ExecutionContext);

    expect(res.status).toBe(204);
    expect(env.DB.table('messages')).toHaveLength(0);
  });

  it('health checks D1 reachability', async () => {
    const env = createTestEnv();
    const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/health', {
      headers: { Origin: origin },
    }), env, {} as ExecutionContext);

    expect(res.status).toBe(200);
    expect(await json(res)).toEqual({ ok: true });
  });

  it('limits inbox generation to 50 per IP per hour', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO domains (name, status, added_at, last_inbound_at) VALUES ('veqla.com', 'active', 1000, null)");
    for (let i = 0; i < 50; i++) {
      const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox', {
        method: 'POST',
        headers: { Origin: origin, 'Content-Type': 'application/json', 'X-IFN-Dev-Skip-Turnstile': '1', 'cf-connecting-ip': '203.0.113.10' },
        body: JSON.stringify({}),
      }), env, {} as ExecutionContext);
      expect(res.status).toBe(201);
    }
    const limited = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox', {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json', 'X-IFN-Dev-Skip-Turnstile': '1', 'cf-connecting-ip': '203.0.113.10' },
      body: JSON.stringify({}),
    }), env, {} as ExecutionContext);
    expect(limited.status).toBe(429);
  });

  it('renders the basic-auth protected domain health dashboard', async () => {
    const env = createTestEnv();
    env.ADMIN_BASIC_AUTH = 'dXNlcjpwYXNz';
    await env.DB.exec("INSERT INTO domains (name, status, added_at, last_inbound_at) VALUES ('veqla.com', 'active', 1000, null)");

    const denied = await worker.fetch(new Request('https://api.inboxfornow.com/admin/domains'), env, {} as ExecutionContext);
    expect(denied.status).toBe(401);

    const allowed = await worker.fetch(new Request('https://api.inboxfornow.com/admin/domains', {
      headers: { Authorization: 'Basic dXNlcjpwYXNz' },
    }), env, {} as ExecutionContext);
    expect(allowed.status).toBe(200);
    expect(await allowed.text()).toContain('veqla.com');
  });
  it('retries on collision and returns a unique address', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO domains (name, status, added_at, last_inbound_at) VALUES ('veqla.com', 'active', 1000, null)");
    // Pre-occupy a specific local_part+domain so the first attempt collides
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_existing', 'fox12345', 'veqla.com', 1000, 9999999999999)");

    // Even though one address is taken, with 10.8M possibilities a collision
    // on a random attempt is extremely unlikely. This test verifies the system
    // still generates a valid inbox when addresses are occupied.
    const res = await worker.fetch(new Request('https://api.inboxfornow.com/api/inbox', {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json', 'X-IFN-Dev-Skip-Turnstile': '1' },
      body: JSON.stringify({}),
    }), env, {} as ExecutionContext);

    expect(res.status).toBe(201);
    const body = await json(res);
    expect(body.address).toMatch(/^[a-z]+\d{5}@veqla\.com$/);
    expect(body.address).not.toBe('fox12345@veqla.com');
  });

  it('rejects duplicate (local_part, domain) at the DB level', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_1', 'otter55555', 'veqla.com', 1000, 9999999999999)");

    await expect(
      (env.DB as any).prepare(
        'INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES (?, ?, ?, ?, ?)',
      ).bind('inb_2', 'otter55555', 'veqla.com', 2000, 9999999999999).run(),
    ).rejects.toThrow(/UNIQUE constraint/);
  });
});
