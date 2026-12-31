import { describe, expect, it } from 'vitest';
import { createTestEnv } from './helpers';
import worker from '../src/index';

describe('Cron Worker', () => {
  it('deletes expired messages and inboxes', async () => {
    const env = createTestEnv();
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('old', 'old', 'veqla.com', 1, 2)");
    await env.DB.exec("INSERT INTO inboxes (id, local_part, domain, created_at, expires_at) VALUES ('live', 'live', 'veqla.com', 1, 9999999999999)");
    await env.DB.exec("INSERT INTO messages (id, inbox_id, from_name, from_email, subject, body_html, preview, otp, received_at, expires_at) VALUES ('old_msg', 'old', 'Sender', 's@example.com', 'Subject', '<p>Hi</p>', 'Hi', null, 1, 2)");

    await worker.scheduled({} as ScheduledController, env, {} as ExecutionContext);

    expect(env.DB.table('inboxes').map((row) => row.id)).toEqual(['live']);
    expect(env.DB.table('messages')).toHaveLength(0);
  });

  it('purges finished rate-limit windows, raw-IP keys left by older versions, and old salts', async () => {
    const env = createTestEnv();
    const window = Math.floor(Date.now() / 3_600_000) * 3_600_000;
    const today = new Date().toISOString().slice(0, 10);
    await env.DB.exec(`INSERT INTO rate_limits (key, window_start, count) VALUES ('inbox:203.0.113.10', ${window - 3_600_000}, 1)`);
    await env.DB.exec(`INSERT INTO rate_limits (key, window_start, count) VALUES ('inbox:current', ${window}, 1)`);
    await env.DB.exec("INSERT INTO rate_limit_salts (day, salt) VALUES ('2020-01-01', 'old')");
    await env.DB.exec(`INSERT INTO rate_limit_salts (day, salt) VALUES ('${today}', 'current')`);

    await worker.scheduled({} as ScheduledController, env, {} as ExecutionContext);

    expect(env.DB.table('rate_limits').map((r) => r.key)).toEqual(['inbox:current']);
    expect(env.DB.table('rate_limit_salts').map((r) => r.salt)).toEqual(['current']);
  });
});
