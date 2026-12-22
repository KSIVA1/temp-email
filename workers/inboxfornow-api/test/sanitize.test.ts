import { describe, expect, it } from 'vitest';
import { detectOTP, sanitizeMessageHtml } from '../src/mail';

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
});
