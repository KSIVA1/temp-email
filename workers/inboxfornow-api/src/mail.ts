const OTP_KEYWORDS = /\b(code|verification|verify|otp|pin|one[\s-]?time|passcode|password)\b/i;
const OTP_PATTERN = /\b(?:\d[\s-]?){3,7}\d\b|\b[A-Z0-9]{4,8}\b/;

const ALLOWED_TAGS = [
  'p', 'a', 'b', 'strong', 'i', 'em', 'br', 'ul', 'ol', 'li', 'blockquote',
  'span', 'div', 'h1', 'h2', 'h3', 'h4', 'table', 'tr', 'td',
];

// Senders control this input, so every pattern below must run in linear time.
// "<[^>]*>" does not: with no ">" left, each "<" scans to the end and fails. These
// helpers search only the part where a match is certain, which gives the same result.
function replaceTags(html: string, replacement: string): string {
  const end = html.lastIndexOf('>') + 1;
  return html.slice(0, end).replace(/<[^>]+>/g, replacement) + html.slice(end);
}

function removeBetween(html: string, open: string, close: string): string {
  let end = 0;
  for (const match of html.matchAll(new RegExp(close, 'gi'))) end = match.index + match[0].length;
  return html.slice(0, end).replace(new RegExp(`${open}[\\s\\S]*?${close}`, 'gi'), '') + html.slice(end);
}

function removeBlocks(html: string, tags: string[]): string {
  return tags.reduce((rest, tag) => removeBetween(rest, `<${tag}\\b`, `</${tag}>`), html);
}

function markedCode(html: string): string | null {
  const head = html.slice(0, html.lastIndexOf('>') + 1);
  for (const tag of head.matchAll(/<[^>]+>/g)) {
    const isMarked = Array.from(tag[0].matchAll(/class\s*=\s*["']([^"']*)["']/gi)).some(([, names]) => /\botp\b/i.test(names));
    if (!isMarked) continue;
    const start = tag.index + tag[0].length;
    return head.slice(start, start + 2000).match(/^([\s\S]*?)<\/[^>]+>/)?.[1] ?? null;
  }
  return null;
}

export function detectOTP(html: string): string | null {
  const marked = markedCode(html);
  if (marked) {
    const code = replaceTags(marked.replace(/&nbsp;/g, ' '), '').replace(/[\s-]/g, '').trim();
    if (/^[A-Z0-9]{4,10}$/i.test(code)) return code.toUpperCase();
  }

  const text = replaceTags(removeBlocks(html, ['script', 'style']).replace(/&nbsp;/g, ' '), ' ')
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
  const source = removeBlocks(removeBetween(input, '<!--', '-->'), ['script', 'style', 'iframe', 'object', 'embed', 'form', 'img']);
  const end = source.lastIndexOf('>') + 1;
  // Every "<" that does not start a complete tag is escaped. Left as it is, it could
  // join the text after a removed tag to make a new one: "<<x>img onerror=...>".
  const html = source.slice(0, end)
    .replace(/<(?:[!?][^>]*>|\/?([a-z0-9-]+)([^>]*)>)?/gi, (raw, tagName: string | undefined, attrs: string) => {
      // Doctypes and leftover Outlook conditions are markup; a lone "<" is text.
      if (!tagName) return raw === '<' ? '&lt;' : '';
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
    }) + source.slice(end).replace(/</g, '&lt;');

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
  return replaceTags(html, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 180);
}

function countBlocked(html: string): number {
  const matches = html.match(/<(script|style|iframe|object|embed|form|img)\b|javascript:/gi);
  return matches?.length ?? 0;
}
