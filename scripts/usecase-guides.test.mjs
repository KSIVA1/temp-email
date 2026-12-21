import test from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../src/data/usecase-guides.ts';

const strip = (s) => s.replace(/<[^>]+>/g, '');
const texts = (g) => [g.intro, ...g.sections.flatMap((s) => s.blocks.flatMap((b) => b.p ? [b.p] : b.ul ?? b.ol)), ...g.faqs.map((f) => f.a)];
// These guides add depth to pages that keep other content, so they need fewer FAQs and words.
const ADDON = new Set(['venmo', 'reddit', 'spotify', 'amazon', 'twitter', 'steam']);
// Reddit's and X's official help centers were not readable, so those guides make no sourced platform claims.
const UNSOURCED = new Set(['reddit', 'twitter']);
const OFFICIAL = /^https:\/\/(help\.instagram\.com|support\.tiktok\.com|www\.tiktok\.com\/support|help\.venmo\.com|support\.google\.com\/(youtube|accounts)|support\.spotify\.com|help\.steampowered\.com|digprjsurvey\.amazon\.com\/csad\/help)\//;

test('covers instagram, tiktok, youtube, venmo, reddit, spotify, amazon, twitter and steam', () => {
  assert.deepEqual(guides.map((g) => g.slug).sort(), ['amazon', 'instagram', 'reddit', 'spotify', 'steam', 'tiktok', 'twitter', 'venmo', 'youtube']);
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
    if (!UNSOURCED.has(g.slug)) assert.ok(g.sources.length >= 1, `${g.slug}: needs at least one official source`);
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

const inventedInbox = (all, slug) => {
  // Every guide that describes our inbox must use the real product limits from the worker.
  assert.match(all, /10 minutes/, `${slug}: 10-minute start`);
  assert.match(all, /24 hours/, `${slug}: 24-hour ceiling`);
  assert.match(all, /every 5 minutes/, `${slug}: cleanup interval`);
};

test('amazon guide quotes its two sources and never invents order-email or 2SV-method facts', () => {
  const g = guides.find((x) => x.slug === 'amazon');
  const all = texts(g).map(strip).join(' ');
  assert.equal(g.sources.length, 2);
  assert.ok(g.sources.every((s) => s.url.startsWith('https://digprjsurvey.amazon.com/csad/help/node/')));
  assert.match(all, /“To edit your name, email, mobile number, or password\.”/);
  assert.match(all, /“Access an invoice\.”/);
  assert.match(all, /“the phone number or email associated to your account”/);
  assert.match(all, /“To regain access to your account, you’ll need to verify your identity by signing in\.”/);
  assert.match(all, /“try to sign in with a registered backup method or from a trusted device”/);
  assert.match(all, /Our reading is/i);
  assert.match(all, /second Amazon account/i);
  assert.ok(g.unverified.some((u) => /which emails Amazon sends/i.test(u)));
  assert.ok(g.unverified.some((u) => /two-step verification methods/i.test(u)));
  // The page that lists 2SV methods had no readable text, so no method may be named as an Amazon fact.
  assert.doesNotMatch(all, /authenticator app|text message/i);
  inventedInbox(all, 'amazon');
  const words = all.split(/\s+/).length;
  assert.ok(words >= 1100 && words <= 1700, `amazon: ${words} words`);
});

test('steam guide quotes its three sources, flags the 30-minute vs 10-minute mismatch and refuses ban evasion', () => {
  const g = guides.find((x) => x.slug === 'steam');
  const all = texts(g).map(strip).join(' ');
  assert.equal(g.sources.length, 3);
  assert.ok(g.sources.every((s) => s.url.startsWith('https://help.steampowered.com/')));
  assert.match(all, /“Steam Guard emails are sent to the last email address registered for your Steam account\.”/);
  assert.match(all, /“Steam Guard protects your Steam account by requiring access to your verified email account\. This second layer of security depends on your email account also being secure\.”/);
  assert.match(all, /“Always ensure that you enter the most recent code sent or generated - older codes will not work!”/);
  assert.match(all, /“Wait up to 30 minutes for the email to be delivered,”/);
  assert.match(all, /after 3 hours/);
  assert.match(all, /evade a ban/i);
  assert.match(all, /never hand over a code|never provide your Steam account/i);
  assert.ok(g.unverified.some((u) => /30 minutes/.test(u)));
  inventedInbox(all, 'steam');
  const words = all.split(/\s+/).length;
  assert.ok(words >= 1100 && words <= 1700, `steam: ${words} words`);
});

test('twitter guide states no X-specific platform rules and says so', () => {
  const g = guides.find((x) => x.slug === 'twitter');
  const all = texts(g).map(strip).join(' ');
  assert.equal(g.sources.length, 0);
  assert.ok(g.unverified.length >= 4);
  assert.doesNotMatch(all, /\b(x|twitter) (requires|asks for|sends|supports|lets you|allows)\b/i);
  assert.match(all, /not a statement of X’s settings/);
  assert.match(all, /we have not checked those details against X’s official help pages|have not checked them/);
  assert.match(all, /alias/i);
  assert.match(all, /ban evasion/i);
  inventedInbox(all, 'twitter');
  const words = all.split(/\s+/).length;
  assert.ok(words >= 1100 && words <= 1700, `twitter: ${words} words`);
});
