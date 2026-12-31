const OTP_KEYWORDS = /\b(code|verification|verify|otp|pin|one[\s-]?time|passcode|password)\b/i;
const OTP_PATTERN = /\b(?:\d[\s-]?){3,7}\d\b|\b[A-Z0-9]{4,8}\b/;

const ALLOWED_TAGS = [
  'p', 'a', 'b', 'strong', 'i', 'em', 'br', 'ul', 'ol', 'li', 'blockquote',
  'span', 'div', 'h1', 'h2', 'h3', 'h4', 'table', 'tr', 'td',
];

export function detectOTP(html: string): string | null {
  const explicit = html.match(/<[^>]+class\s*=\s*["'][^"']*\botp\b[^"']*["'][^>]*>([\s\S]*?)<\/[^>]+>/i);
  if (explicit) {
    const code = explicit[1].replace(/&nbsp;/g, ' ').replace(/<[^>]+>/g, '').replace(/[\s-]/g, '').trim();
    if (/^[A-Z0-9]{4,10}$/i.test(code)) return code.toUpperCase();
  }

  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    // Link tokens and request IDs are not user-entered verification codes.
    .replace(/\bhttps?:\/\/[^\s<]+/gi, ' ')
    .replace(/\b[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const keyword = OTP_KEYWORDS.exec(text);
  if (keyword) {
    const window = text.slice(keyword.index, keyword.index + 120);
    const match = OTP_PATTERN.exec(window);
    if (match) {
      const code = match[0].replace(/[\s-]/g, '');
      if (/^[A-Z0-9]{4,10}$/i.test(code) && !/^[a-z]+$/i.test(code)) return code.toUpperCase();
    }
  }

  const standalone = text.match(/\b\d{3}[\s-]?\d{3}\b|\b\d{4,8}\b/);
  if (standalone) {
    const code = standalone[0].replace(/[\s-]/g, '');
    if (/^\d{4,8}$/.test(code)) return code;
  }

  return null;
}

export function sanitizeMessageHtml(input: string): { html: string; stripCount: number } {
  const beforeBlocked = countBlocked(input);
  const html = input
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<(iframe|object|embed|form|img)\b[^>]*>(?:[\s\S]*?<\/\1>)?/gi, '')
    .replace(/<\/?([a-z0-9-]+)([^>]*)>/gi, (raw, tagName: string, attrs: string) => {
      const tag = tagName.toLowerCase();
      const closing = raw.startsWith('</');
      if (!ALLOWED_TAGS.includes(tag)) return '';
      if (closing) return `</${tag}>`;
      if (tag === 'br') return '<br>';
      if (tag !== 'a') return `<${tag}>`;

      const href = attrs.match(/\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      // HTML writes "&" as "&amp;" inside attributes; decode it or multi-parameter links break.
      const url = decodeAmpersands(href?.[1] || href?.[2] || href?.[3] || '');
      if (!/^https?:\/\//i.test(url)) return '<a>';
      return `<a href="/r?u=${encodeURIComponent(url)}" rel="noopener noreferrer nofollow">`;
    });

  const afterBlocked = countBlocked(html);
  return {
    html,
    stripCount: Math.max(0, beforeBlocked - afterBlocked),
  };
}

// The addresses as sent, unlike the sanitized body, whose links go through /r.
export function extractLinks(html: string, text: string): string[] {
  const links = new Set<string>();
  for (const [, double, single, bare] of html.matchAll(/<a\b[^<>]*?\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
    const url = decodeAmpersands(double ?? single ?? bare ?? '').trim();
    if (/^https?:\/\//i.test(url)) links.add(url);
  }
  for (const [match] of text.matchAll(/https?:\/\/[^\s<>"']+/gi)) {
    if (match.length <= 4096) links.add(match.replace(/[.,;:!?)\]]+$/, ''));
  }
  return [...links].slice(0, 100);
}

// Every pattern here must stay linear, because senders control the input.
export function textFromHtml(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?(?:<\/\1>|$)/gi, '')
    .replace(/<br\s*\/?>|<\/(p|div|h[1-6]|li|tr)>/gi, '\n')
    .replace(/<[^<>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&#0*39;/g, "'")
    .replace(/&(?:amp|#0*38|#x0*26);/gi, '&')
    .replace(/[^\S\n]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n')
    .trim();
}

function decodeAmpersands(value: string): string {
  return value.replace(/&(?:amp|#0*38|#x0*26);/gi, '&');
}

export function previewFromHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 180);
}

function countBlocked(html: string): number {
  const matches = html.match(/<(script|style|iframe|object|embed|form|img)\b|javascript:/gi);
  return matches?.length ?? 0;
}
