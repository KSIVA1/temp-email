import PostalMime from 'postal-mime';
import { detectOTP, extractLinks, previewFromHtml, sanitizeMessageHtml, textFromHtml } from './mail';
import { looksIssued } from './address';
import { consumeMessage, senderAllowed, sendersOf } from './api-keys';
import { MESSAGE_TTL_MS } from './lifetime';
import { utcDay } from './rate-limit';
import type { ApiKeyRow, Env, InboxRow, MailOutcome } from './types';

type ParsedEmail = Awaited<ReturnType<typeof PostalMime.parse>>;

// D1 rows stop at 2 MB. This leaves room for the headers.
const MAX_API_BODY_BYTES = 1_500_000;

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
    // Issued addresses are stored in lowercase, so this can use the unique index.
    'SELECT * FROM inboxes WHERE local_part = ? AND domain = ? AND expires_at > ?',
  ).bind(localPart, domain, Date.now()).first<InboxRow>();
  if (!inbox) {
    message.setReject('Inbox not found or expired');
    if (!await isApiDomain(env, domain)) await countMail(env, looksIssued(localPart) ? 'expired_address' : 'unknown_address');
    return;
  }

  const parsed = await PostalMime.parse(await readRaw(message));
  const from = parseAddress(parsed.from?.address || message.from);
  if (inbox.key_id) {
    await deliverToApiInbox(message, parsed, inbox, env);
    return;
  }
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

// API inboxes keep the message as sent, because tests check it. It is only ever
// returned as JSON to the key that owns the inbox, never rendered on our site.
async function deliverToApiInbox(message: EmailLike, parsed: ParsedEmail, inbox: InboxRow, env: Env): Promise<void> {
  const key = await env.DB.prepare('SELECT * FROM api_keys WHERE id = ?').bind(inbox.key_id).first<ApiKeyRow>();
  if (!key) {
    message.setReject('Inbox not found or expired');
    return;
  }
  const from = parsed.from?.address || message.from;
  const senderDomain = from.toLowerCase().split('@').pop() ?? '';
  const refuse = async (reason: string, reply: string) => {
    message.setReject(reply);
    await env.DB.prepare('UPDATE inboxes SET refused_sender = ?, refused_reason = ? WHERE id = ?').bind(senderDomain, reason, inbox.id).run();
  };

  if (!senderAllowed(sendersOf(key), senderDomain)) return refuse('sender_not_allowed', 'Sender not allowed for this inbox');
  const tooLarge = (content: string) => new TextEncoder().encode(content).length > MAX_API_BODY_BYTES;
  const html = parsed.html ?? '';
  if (tooLarge(html + (parsed.text ?? ''))) return refuse('message_too_large', 'Message too large');
  const text = parsed.text || textFromHtml(html);
  const links = JSON.stringify(extractLinks(html, text));
  if (tooLarge(html + text + links)) return refuse('message_too_large', 'Message too large');
  if (!await consumeMessage(env, key)) return refuse('daily_message_limit', 'Daily message limit reached');

  const now = Date.now();
  await env.DB.prepare(
    `INSERT INTO messages (id, inbox_id, from_name, from_email, subject, body_html, preview, otp, received_at, expires_at, body_text, links)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(
    `msg_${crypto.randomUUID()}`, inbox.id, parsed.from?.name ?? '', from, parsed.subject ?? '', html, '',
    detectOTP(html || escapeHtml(text)), now, Math.min(inbox.expires_at, now + MESSAGE_TTL_MS), text,
    links,
  ).run();
  await env.DB.prepare('UPDATE domains SET last_inbound_at = ? WHERE name = ?').bind(now, inbox.domain).run();
}

async function isApiDomain(env: Env, domain: string): Promise<boolean> {
  return !!await env.DB.prepare("SELECT 1 FROM domains WHERE name = ? AND pool = 'api'").bind(domain).first();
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
