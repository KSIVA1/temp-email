import { describe, expect, it } from 'vitest';
import { detectOTP, extractLinks, previewFromHtml, sanitizeMessageHtml, textFromHtml } from '../src/mail';

describe('mail sanitization', () => {
  it('uses the client-compatible OTP detection rules', () => {
    expect(detectOTP('<p>Your verification code is <span class="otp">274 016</span></p>')).toBe('274016');
    expect(detectOTP('<p>Use code 938421 to continue</p>')).toBe('938421');
  });

  it('does not copy request UUID fragments or visible URL tokens as verification codes', () => {
    expect(detectOTP('<p>Request: 12345678-1234-1234-1234-123456789012</p><a href="/r?u=test">Complete verify</a>')).toBeNull();
    expect(detectOTP('<p>Reset your password: https://example.com/reset?token=654321</p>')).toBeNull();
    expect(detectOTP('<p>Request: 12345678-1234-1234-1234-123456789012</p><p>Your verification code is 274 016</p>')).toBe('274016');
    expect(detectOTP('<p>Your code is AB12CD</p>')).toBe('AB12CD');
    expect(detectOTP('<p>938421</p>')).toBe('938421');
  });

  it('keeps safe tags while stripping scripts, styles, images, forms, and unsafe links', () => {
    const sanitized = sanitizeMessageHtml('<h1>Hi</h1><style>*{}</style><p><strong>Code</strong></p><form></form><iframe></iframe><img src=x><a href="javascript:alert(1)">bad</a><a href="https://example.com/path?q=1">good</a>');

    expect(sanitized.html).toContain('<h1>Hi</h1>');
    expect(sanitized.html).toContain('<strong>Code</strong>');
    expect(sanitized.html).not.toContain('<style');
    expect(sanitized.html).not.toContain('<form');
    expect(sanitized.html).not.toContain('<iframe');
    expect(sanitized.html).not.toContain('<img');
    expect(sanitized.html).not.toContain('javascript:');
    expect(sanitized.html).toContain('/r?u=https%3A%2F%2Fexample.com%2Fpath%3Fq%3D1');
    expect(sanitized.stripCount).toBeGreaterThan(0);
  });

  it('decodes HTML ampersands in link targets so multi-parameter links survive', () => {
    const { html } = sanitizeMessageHtml('<a href="https://example.com/verify?token=T&amp;user=1">Verify</a>');
    expect(html).toContain(`/r?u=${encodeURIComponent('https://example.com/verify?token=T&user=1')}`);
  });

  // /guides/testing-signup-emails/ describes this behaviour; update the page if it changes.
  it('renders complex templates the way the signup testing guide says', () => {
    const { html } = sanitizeMessageHtml('<head><title>Title text</title></head><table width="600"><thead><tr><th>Head</th></tr></thead><tr><td colspan="2">Cell</td></tr></table><h5>Five</h5><button>Press</button><div style="display:none">Preheader</div><a href="myapp://open">App</a><a href="/relative">Rel</a><a href="mailto:a@example.com">Mail</a><form><p>Inside form</p></form><img src="x" alt="Alt text"><p>https://example.com/bare</p>');
    expect(html).toBe('Title text<table><tr>Head</tr><tr><td>Cell</td></tr></table>FivePress<div>Preheader</div><a>App</a><a>Rel</a><a>Mail</a><p>https://example.com/bare</p>');
  });

  it('cannot be tricked into assembling a tag from the pieces around a removed one', () => {
    const attacks = [
      '<<foo>img src=x onerror=alert(1)>', '<<foo>script>alert(1)<<foo>/script>', '<<<foo><foo>img src=x onerror=alert(1)>',
      '<<img>img src=x onerror=alert(1)>', '<<script></script>img src=x onerror=alert(1)>', '<scr<script></script>ipt>alert(1)</script>',
      '<p>x</p><img src=x onerror=alert(1) ', '<svg/onload=alert(1)', '<<b>svg onload=alert(1)>', '</<foo>p onclick=alert(1)>', '<!--<foo>--><<!---->img src=x onerror=alert(1)>',
      '<a href="https://x.example/"onclick=alert(1)>x</a>', '<p onclick=alert(1)>x</p>',
    ];
    const safeTag = /^<(?:\/?(?:p|a|b|strong|i|em|ul|ol|li|blockquote|span|div|h[1-4]|table|tr|td)|br|a href="\/r\?u=[^"<>]*" rel="noopener noreferrer nofollow")>/;
    const pieces = ['<', '>', '</', '<foo>', '<!', '<?', '<img ', 'img src=x onerror=alert(1)', '<script>', '</script>', '<p>', '"', "'", '/', '<!--', '-->', 'x', '<a href="https://x.example/">', '\n'];
    let seed = 1;
    for (let i = 0; i < 20_000; i++) {
      let html = '';
      for (let j = 0; j < 8; j++) { seed = (seed * 48271) % 2147483647; html += pieces[seed % pieces.length]; }
      attacks.push(html);
    }
    for (const attack of attacks) {
      const { html } = sanitizeMessageHtml(attack);
      for (const { index } of html.matchAll(/</g)) {
        if (!safeTag.test(html.slice(index))) expect.fail(`${JSON.stringify(attack)} became ${JSON.stringify(html)}`);
      }
    }
  });

  it('keeps ordinary text that contains a less-than sign', () => {
    expect(sanitizeMessageHtml('<p>1 < 2 and a &lt; b</p>').html).toBe('<p>1 &lt; 2 and a &lt; b</p>');
  });

  it('leaves out doctypes, comments and Outlook conditions without losing the content around them', () => {
    const html = '<!DOCTYPE html><?xml version="1.0"?><!--[if mso]><table><tr><td>Outlook only</td></tr></table><![endif]--><!--[if !mso]><!--><p>Code 482910</p><!--<![endif]--><![if !mso]><p>Bye</p><![endif]><!-- note > here -->';
    expect(sanitizeMessageHtml(html).html).toBe('<p>Code 482910</p><p>Bye</p>');
  });

  it('handles hostile markup in linear time', () => {
    const slow: string[] = [];
    const pieces = ['<a ', '<a href=', '<style>', '<script>', '<', '</', '<!--', '-->', '<!', '<img src=', '<img>', '<p class="otp">', '<p class="', 'class="otp ', '<form>', '\n ', '&amp;', 'http://x', '12-', '.'];
    for (const piece of pieces) {
      const input = piece.repeat(Math.ceil(400_000 / piece.length));
      for (const run of [detectOTP, sanitizeMessageHtml, previewFromHtml, textFromHtml, (html: string) => extractLinks(html, html)]) {
        const started = performance.now();
        run(input);
        if (performance.now() - started > 500) slow.push(`${run.name} ${piece}`);
      }
    }
    expect(slow).toEqual([]);
  });
});
