import test from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../src/data/usecase-guides.ts';

const strip = (s) => s.replace(/<[^>]+>/g, '');
const texts = (g) => [g.intro, ...g.sections.flatMap((s) => s.blocks.flatMap((b) => b.p ? [b.p] : b.ul ?? b.ol)), ...g.faqs.map((f) => f.a)];
// Venmo and Reddit add depth to pages that keep other content, so they need fewer FAQs and words.
const ADDON = new Set(['venmo', 'reddit', 'spotify']);
const OFFICIAL = /^https:\/\/(help\.instagram\.com|support\.tiktok\.com|www\.tiktok\.com\/support|help\.venmo\.com|support\.google\.com\/(youtube|accounts)|support\.spotify\.com)\//;

test('covers instagram, tiktok, youtube, venmo, reddit and spotify', () => {
  assert.deepEqual(guides.map((g) => g.slug).sort(), ['instagram', 'reddit', 'spotify', 'tiktok', 'venmo', 'youtube']);
});

test('each guide has depth, unique ids and a real FAQ', () => {
  for (const g of guides) {
    const addon = ADDON.has(g.slug);
    assert.ok(g.sections.length >= (addon ? 5 : 5), `${g.slug}: sections`);
    assert.ok(g.faqs.length >= (addon ? 3 : 6), `${g.slug}: faqs`);
    assert.ok(g.description.length >= 100 && g.description.length <= 200, `${g.slug}: description length ${g.description.length}`);
    const ids = g.sections.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length, `${g.slug}: duplicate ids`);
    assert.ok(g.faqs.every((f) => f.q.endsWith('?') && f.a.length > 60));
    const words = texts(g).map(strip).join(' ').split(/\s+/).length;
    assert.ok(words >= (addon ? 550 : 700), `${g.slug}: only ${words} words`);
  }
});

test('no sentence is repeated across platforms', () => {
  const seen = new Map();
  for (const g of guides) {
    for (const t of texts(g)) for (const sentence of strip(t).split(/(?<=[.!?])\s+/)) {
      const key = sentence.trim().toLowerCase();
      if (key.length < 40) continue;
      assert.ok(!seen.has(key) || seen.get(key) === g.slug, `"${sentence}" repeated in ${seen.get(key)} and ${g.slug}`);
      seen.set(key, g.slug);
    }
  }
});

test('sources are official help pages and every inline help link is listed', () => {
  for (const g of guides) {
    // Reddit's official help center refused automated access, so that guide makes no sourced platform claims.
    if (g.slug !== 'reddit') assert.ok(g.sources.length >= 1, `${g.slug}: needs at least one official source`);
    for (const s of g.sources) assert.match(s.url, OFFICIAL, `${g.slug}: ${s.url}`);
    const cited = new Set(g.sources.map((s) => s.url));
    for (const t of texts(g)) for (const [, href] of t.matchAll(/href="(https?:[^"]+)"/g)) {
      assert.ok(cited.has(href), `${g.slug}: ${href} used inline but not in sources`);
    }
  }
});

test('no guide claims disposable-domain acceptance or mentions tooling limits', () => {
  for (const g of guides) {
    const all = texts(g).map(strip).join(' ');
    assert.ok(g.unverified.some((u) => /disposable|accept|block/i.test(u)), `${g.slug}: list the domain-acceptance gap`);
    assert.doesNotMatch(all, /automated reader|could not (read|load)|did not load|unable to read/i, `${g.slug}: tooling-limit wording`);
    assert.doesNotMatch(all, /\b(accepts|allows|permits) (our|InboxForNow|disposable)/i, `${g.slug}: acceptance claim`);
  }
});

test('venmo guide is safety-first and quotes only what the cited pages say', () => {
  const g = guides.find((x) => x.slug === 'venmo');
  const all = texts(g).map(strip).join(' ');
  assert.equal(g.sources.length, 3);
  assert.match(all, /bad idea|real mailbox|real email only/i);
  assert.match(all, /“Verify your phone number and email address\.”/);
  assert.match(all, /“Venmo is a regulated money transfer service, so there are times when we need to verify the identity of our users\.”/);
  assert.match(all, /alias/i);
  assert.doesNotMatch(all, /bypass|evade (kyc|verification)|skip (the )?verification/i);
});

test('reddit guide cites no unverified platform facts and refuses evasion', () => {
  const g = guides.find((x) => x.slug === 'reddit');
  const all = texts(g).map(strip).join(' ');
  assert.equal(g.sources.length, 0);
  assert.ok(g.unverified.length >= 4);
  assert.doesNotMatch(all, /reddit (requires|asks for|sends) (an?|your|the) /i);
  assert.match(all, /evade a ban/i);
  assert.match(all, /alias/i);
});

test('spotify guide quotes its sources, is safety-first and refuses trial abuse', () => {
  const g = guides.find((x) => x.slug === 'spotify');
  const all = texts(g).map(strip).join(' ');
  assert.equal(g.sources.length, 3);
  assert.ok(g.sources.every((s) => s.url.startsWith('https://support.spotify.com/')));
  assert.match(all, /“You need access to the email address associated with your Spotify account to open the password reset link we email you\.”/);
  assert.match(all, /“For security, we sometimes ask you to verify your email address\.”/);
  assert.match(all, /bad idea/i);
  assert.match(all, /alias/i);
  assert.match(all, /family plan/i);
  assert.match(all, /against Spotify’s terms/i);
  assert.doesNotMatch(all, /unlimited (free )?trials|bypass|evade/i);
  const words = all.split(/\s+/).length;
  assert.ok(words >= 500 && words <= 900, `spotify: ${words} words`);
});
