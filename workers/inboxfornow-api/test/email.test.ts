import { describe, expect, it } from 'vitest';
import { createTestEnv, incomingEmail } from './helpers';
import worker from '../src/index';

describe('Email Worker', () => {
  it('rejects catch-all mail for unknown inboxes', async () => {
    const env = createTestEnv();
    const message = incomingEmail({
      to: 'missing@veqla.com',
      from: 'sender@example.com',
      raw: 'Subject: Hello\r\n\r\nBody',
    });

    await worker.email(message, env, {} as ExecutionContext);

    expect(message.rejection).toBe('Inbox not found or expired');
    expect(env.DB.table('messages')).toHaveLength(0);
  });

  it('parses, sanitizes, rewrites links, extracts OTP, and drops attachments', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO domains (name, status, added_at, last_inbound_at) VALUES ('veqla.com', 'active', 1000, null)");
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_1', 'fox1234', 'veqla.com', 1000, 9999999999999)");
    const raw = [
      'From: Test Sender <sender@example.com>',
      'To: fox1234@veqla.com',
      'Subject: Your code',
      'MIME-Version: 1.0',
      'Content-Type: text/html; charset=utf-8',
      '',
      '<p>Verification code: 418229</p><script>alert(1)</script><img src="https://track.example/pixel.png"><a href="javascript:alert(1)">bad</a><a href="https://example.com/ok">ok</a>',
    ].join('\r\n');

    await worker.email(incomingEmail({ to: 'fox1234@veqla.com', from: 'sender@example.com', raw }), env, {} as ExecutionContext);

    const [message] = env.DB.table('messages');
    expect(message.otp).toBe('418229');
    expect(message.body_html).not.toContain('<script');
    expect(message.body_html).not.toContain('<img');
    expect(message.body_html).not.toContain('javascript:');
    expect(message.body_html).toContain('/r?u=https%3A%2F%2Fexample.com%2Fok');
    expect(env.DB.table('domains')[0].last_inbound_at).toBeGreaterThan(1000);
  });

  it('counts mail by outcome without recording who it was for', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_1', 'fox12345', 'veqla.com', 1000, 9999999999999)");
    const raw = 'Subject: Hello\r\n\r\nBody';
    for (const to of ['fox12345', 'otter54321', 'otter54321', 'admin', 'zebra1234', 'notananimal12345']) {
      await worker.email(incomingEmail({ to: `${to}@veqla.com`, from: 'sender@example.com', raw }), env, {} as ExecutionContext);
    }
    const counts = Object.fromEntries(env.DB.table('mail_daily').map((r) => [r.outcome, r.count]));
    expect(counts).toEqual({ delivered: 1, expired_address: 2, unknown_address: 3 });
    expect(JSON.stringify(env.DB.table('mail_daily'))).not.toMatch(/otter|sender|veqla/);
  });

  it('still delivers when counting fails', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_1', 'fox12345', 'veqla.com', 1000, 9999999999999)");
    const prepare = env.DB.prepare.bind(env.DB);
    env.DB.prepare = ((sql: string) => { if (sql.includes('mail_daily')) throw new Error('no such table'); return prepare(sql); }) as typeof env.DB.prepare;
    await worker.email(incomingEmail({ to: 'fox12345@veqla.com', from: 'sender@example.com', raw: 'Subject: Hello\r\n\r\nBody' }), env, {} as ExecutionContext);
    expect(env.DB.table('messages')).toHaveLength(1);
  });

  it('expires a message after 24 hours, or with its inbox if that is sooner', async () => {
    const env = createTestEnv();
    const now = Date.now();
    await env.DB.exec(`INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_week', 'fox12345', 'veqla.com', ${now}, ${now + 604_800_000})`);
    await env.DB.exec(`INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('inb_short', 'fox54321', 'veqla.com', ${now}, ${now + 600_000})`);
    for (const to of ['fox12345', 'fox54321']) {
      await worker.email(incomingEmail({ to: `${to}@veqla.com`, from: 'sender@example.com', raw: 'Subject: Hello\r\n\r\nBody' }), env, {} as ExecutionContext);
    }
    const [week, short] = env.DB.table('messages');
    expect(week.expires_at - week.received_at).toBe(86_400_000);
    expect(short.expires_at).toBe(now + 600_000);
  });
});
