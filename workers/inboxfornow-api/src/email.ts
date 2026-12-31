import PostalMime from 'postal-mime';
import { detectOTP, previewFromHtml, sanitizeMessageHtml } from './mail';
import { looksIssued } from './address';
import { MESSAGE_TTL_MS } from './lifetime';
import { utcDay } from './rate-limit';
import type { Env, InboxRow, MailOutcome } from './types';

type EmailLike = ForwardableEmailMessage & {
  raw?: ReadableStream<Uint8Array> | ArrayBuffer | string;
};

export async function handleEmail(message: EmailLike, env: Env): Promise<void> {
  const to = message.to.toLowerCase();
  const [localPart, domain] = to.split('@');
  if (!localPart || !domain) {
    message.setReject('Invalid recipient');
    return;
  }

  const inbox = await env.DB.prepare(
    'SELECT * FROM inboxes WHERE lower(local_part) = ? AND lower(domain) = ? AND expires_at > ?',
  ).bind(localPart, domain, Date.now()).first<InboxRow>();
  if (!inbox) {
    message.setReject('Inbox not found or expired');
    await countMail(env, looksIssued(localPart) ? 'expired_address' : 'unknown_address');
    return;
  }

  const parsed = await PostalMime.parse(await readRaw(message));
  const from = parseAddress(parsed.from?.address || message.from);
  const subject = parsed.subject || '(no subject)';
  const htmlSource = parsed.html || (parsed.text ? `<p>${escapeHtml(parsed.text)}</p>` : '<p></p>');
  const sanitized = sanitizeMessageHtml(htmlSource);
  const otp = detectOTP(sanitized.html);
  const now = Date.now();
  const id = `msg_${crypto.randomUUID()}`;

  await env.DB.prepare(
    'INSERT INTO messages (id, inbox_id, from_name, from_email, subject, body_html, preview, otp, received_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
  ).bind(
    id,
    inbox.id,
    parsed.from?.name || from.name,
    from.email,
    subject,
    sanitized.html,
    previewFromHtml(sanitized.html),
    otp,
    now,
    Math.min(inbox.expires_at, now + MESSAGE_TTL_MS),
  ).run();
  await env.DB.prepare('UPDATE domains SET last_inbound_at = ? WHERE name = ?').bind(now, inbox.domain).run();
  await countMail(env, 'delivered');

  console.log(JSON.stringify({
    event: 'message-received',
    inboxId: inbox.id,
    domain: inbox.domain,
    otpDetected: !!otp,
  }));
  console.log(JSON.stringify({
    event: 'sanitization-strip-count',
    inboxId: inbox.id,
    count: sanitized.stripCount,
  }));
}

// Counting is best effort: it must never turn a delivered message into a failure.
async function countMail(env: Env, outcome: MailOutcome): Promise<void> {
  try {
    await env.DB.prepare(
      'INSERT INTO mail_daily (day, outcome, count) VALUES (?, ?, 1) ON CONFLICT (day, outcome) DO UPDATE SET count = count + 1',
    ).bind(utcDay(Date.now()), outcome).run();
  } catch (error) {
    console.log(JSON.stringify({ event: 'mail-count-error', error: error instanceof Error ? error.message : String(error) }));
  }
}

async function readRaw(message: EmailLike): Promise<ArrayBuffer | string> {
  if (!message.raw) return '';
  if (typeof message.raw === 'string' || message.raw instanceof ArrayBuffer) return message.raw;
  return new Response(message.raw).arrayBuffer();
}

function parseAddress(address: string): { name: string; email: string } {
  return { name: address.split('@')[0] || 'Sender', email: address };
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}
