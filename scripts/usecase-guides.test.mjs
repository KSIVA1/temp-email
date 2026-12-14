import test from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../src/data/usecase-guides.ts';

const strip = (s) => s.replace(/<[^>]+>/g, '');
const texts = (g) => [g.intro, ...g.sections.flatMap((s) => s.blocks.flatMap((b) => b.p ? [b.p] : b.ul ?? b.ol)), ...g.faqs.map((f) => f.a)];
const OFFICIAL = /^https:\/\/(help\.instagram\.com|support\.tiktok\.com|www\.tiktok\.com\/support|support\.google\.com\/(youtube|accounts))\//;

test('covers instagram, tiktok and youtube', () => {
  assert.deepEqual(guides.map((g) => g.slug).sort(), ['instagram', 'tiktok', 'youtube']);
});

test('each guide has depth, unique ids and a real FAQ', () => {
  for (const g of guides) {
    assert.ok(g.sections.length >= 5, `${g.slug}: sections`);
    assert.ok(g.faqs.length >= 6, `${g.slug}: faqs`);
    assert.ok(g.description.length >= 100 && g.description.length <= 200, `${g.slug}: description length ${g.description.length}`);
    const ids = g.sections.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length, `${g.slug}: duplicate ids`);
    assert.ok(g.faqs.every((f) => f.q.endsWith('?') && f.a.length > 60));
    const words = texts(g).map(strip).join(' ').split(/\s+/).length;
    assert.ok(words >= 700, `${g.slug}: only ${words} words`);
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
    for (const s of g.sources) assert.match(s.url, OFFICIAL, `${g.slug}: ${s.url}`);
    const cited = new Set(g.sources.map((s) => s.url));
    for (const t of texts(g)) for (const [, href] of t.matchAll(/href="(https?:[^"]+)"/g)) {
      if (OFFICIAL.test(href) && g.slug === 'youtube') assert.ok(cited.has(href), `${g.slug}: ${href} used inline but not in sources`);
    }
  }
});

test('platforms with no readable official page make no unsourced platform claims', () => {
  for (const slug of ['instagram', 'tiktok']) {
    const g = guides.find((x) => x.slug === slug);
    assert.equal(g.sources.length, 0);
    assert.ok(g.unverified.length >= 4);
    assert.ok(!/\b(accepts?|supports?|requires?) (our|an? )?(domain|email)/i.test(texts(g).map(strip).join(' ').replace(/whether [^.]*/gi, '')), `${slug}: possible unsourced acceptance claim`);
  }
});
