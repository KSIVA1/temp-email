import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { guides } from '../src/data/usecase-guides.ts';
import { eduGuide } from '../src/data/edu-guide.ts';

const EXTRA_OFFICIAL = {
  slack: /^https:\/\/(slack\.com\/(help\/articles\/|terms-of-service\/user$)|www\.salesforce\.com\/en-us\/wp-content\/uploads\/sites\/4\/documents\/legal\/|support\.google\.com\/mail\/)/,
  telegram: /^https:\/\/(telegram\.org\/(faq|privacy|tos)$|core\.telegram\.org\/api\/|translations\.telegram\.org\/en\/)/,
  'epic-games': /^https:\/\/(www\.cisa\.gov\/audiences\/individuals-and-families\/|support\.google\.com\/mail\/)/,
  roblox: /^https:\/\/(about\.roblox\.com\/(parental-controls|safety|community-standards)$|devforum\.roblox\.com\/t\/|support\.google\.com\/mail\/)/,
  twitch: /^https:\/\/(help\.twitch\.tv\/s\/article\/|legal\.twitch\.com\/en\/legal\/|support\.google\.com\/mail\/)/,
  paypal: /^https:\/\/(www\.paypal\.com\/us\/legalhub\/|developer\.paypal\.com\/sandbox-testing\/)/,
  stripe: /^https:\/\/(stripe\.com\/legal\/|support\.stripe\.com\/questions\/|docs\.stripe\.com\/)/,
  claude: /^https:\/\/(support\.claude\.com\/en\/articles\/|www\.anthropic\.com\/legal\/|support\.google\.com\/mail\/)/,
  gemini: /^https:\/\/support\.google\.com\/(gemini|accounts)\/answer\//,
  facebook: /^https:\/\/(www\.facebook\.com\/(help\/\d+|terms)$|support\.google\.com\/a\/users\/answer\/)/,
  discord: /^https:\/\/(support\.discord\.com\/hc\/en-us\/articles\/|discord\.com\/(terms|guidelines)$|support\.google\.com\/a\/users\/answer\/)/,
  netflix: /^https:\/\/(help\.netflix\.com\/en\/|support\.google\.com\/mail\/)/,
  twitter: /^https:\/\/x\.com\/en\/(privacy|tos)$/,
  chatgpt: /^https:\/\/(help\.openai\.com\/en\/articles\/|openai\.com\/policies\/|support\.google\.com\/mail\/)/,
  notion: /^https:\/\/(www\.notion\.com\/help\/|notion\.notion\.site\/Personal-Use-Terms-of-Service-|support\.google\.com\/mail\/)/,
};
const strip = (s) => s.replace(/<[^>]+>/g, '');
const texts = (g) => [g.intro, ...g.sections.flatMap((s) => s.blocks.flatMap((b) => b.p ? [b.p] : b.ul ?? b.ol)), ...g.faqs.map((f) => f.a)];
// These guides add depth to pages that keep other content, so they need fewer FAQs and words.
const ADDON = new Set(['venmo', 'reddit', 'spotify', 'amazon', 'twitter', 'steam']);
// Reddit's official help center was not readable, so that guide makes no sourced platform claims.
const UNSOURCED = new Set(['reddit']);
const OFFICIAL = /^https:\/\/(help\.instagram\.com|support\.tiktok\.com|www\.tiktok\.com\/support|help\.venmo\.com|support\.google\.com\/(youtube|accounts)|support\.spotify\.com|help\.steampowered\.com|digprjsurvey\.amazon\.com\/csad\/help)\//;

// Guides that replaced a template page, each with the statements it must keep.
const REPLACED_TEMPLATE = {
  gemini: [/some features work without signing in/, /for 7 days/, /13 or your country’s minimum/, /Not something we support/],
  claude: [/Do not create a Claude account with a temporary email address/, /cannot currently be changed/, /at least 18/, /We give no help with either/, /phone number that can receive a text/],
  // Money: refusal first. Our inbox matches addresses exactly, so Stripe's tagged test formats must be flagged.
  stripe: [/Never register a real Stripe account with a temporary address/, /send no customer email by default/, /matches the address exactly and rejects tagged variants/, /We will not help with that/],
  // Money and identity: the refusal comes first, and sandbox mail must not be promised to our inbox.
  paypal: [/Do not use a temporary email address for a real PayPal account/, /never leave PayPal/, /never sent outside the sandbox/, /will not catch a PayPal sandbox receipt/, /we will not help treat it as one/],
  twitch: [/six-character code/, /one verified email serve several/, /within 5 minutes/, /we offer no way around it/, /16 in Australia/],
  // Child audience: keep the adult-help and no-ban-evasion statements.
  roblox: [/do not use one in place of a parent’s/, /ask a parent or guardian/, /Never give out a password or code/, /we will not help with it/],
  // Epic's site refused requests, so the guide must keep saying its rules were not reviewed.
  'epic-games': [/we have not reviewed its help pages or terms/, /Do not register an Epic Games account/, /parent or guardian/, /we give no instructions for them/],
  telegram: [/You cannot open a Telegram account with a temporary email address/, /mobile number/, /at least 18/, /we will not suggest ways around it/],
  slack: [/Do not join or create a Slack workspace you care about with a temporary address/, /not available for consumer purposes/, /under 16/, /we do not help with that/],
};

test('covers the older guides and every replaced template page', () => {
  assert.deepEqual(guides.map((g) => g.slug).sort(), ['amazon', 'chatgpt', 'discord', 'facebook', 'instagram', 'netflix', 'notion', 'reddit', 'spotify', 'steam', 'tiktok', 'twitter', 'venmo', 'youtube', ...Object.keys(REPLACED_TEMPLATE)].sort());
});

test('guides that replaced a template page answer first, keep their safety statements and stay in range', () => {
  for (const [slug, required] of Object.entries(REPLACED_TEMPLATE)) {
    const g = guides.find((x) => x.slug === slug);
    const all = texts(g).map(strip).join(' ');
    assert.ok(g.title.length <= 60, `${slug}: title ${g.title.length}`);
    assert.ok(g.description.length >= 120 && g.description.length <= 155, `${slug}: description ${g.description.length}`);
    for (const pattern of required) assert.match(all, pattern, `${slug}: ${pattern}`);
    assert.doesNotMatch(all, /bypass|evade|unlimited (free )?(trials|accounts)/i, slug);
    inventedInbox(all, slug);
    const words = all.split(/\s+/).length;
    assert.ok(words >= 800 && words <= 1500, `${slug}: ${words} words`);
    assert.equal(new Set(g.sources.map((s) => s.url)).size, g.sources.length, `${slug}: duplicate source`);
  }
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
    for (const s of g.sources) assert.match(s.url, EXTRA_OFFICIAL[g.slug] ?? OFFICIAL, `${g.slug}: ${s.url}`);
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
  assert.match(all, /7 days/, `${slug}: address lifetime`);
  assert.match(all, /24 hours after it arrives/, `${slug}: message lifetime`);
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

test('netflix guide is safety-first, sourced and refuses trial or sharing abuse', () => {
  const g = guides.find((x) => x.slug === 'netflix');
  const all = texts(g).map(strip).join(' ');
  assert.match(all, /does not offer free trials/);
  assert.match(all, /poor choice/);
  assert.match(all, /Our reading is/);
  assert.match(all, /we do not help with getting around account, sharing or payment rules/);
  assert.doesNotMatch(all, /bypass|evade|unlimited (free )?trials/i);
  assert.ok(g.unverified.some((u) => /plus addresses/i.test(u)));
  inventedInbox(all, 'netflix');
});

test('chatgpt guide leads with the no-account option, keeps the move window right and refuses evasion', () => {
  const g = guides.find((x) => x.slug === 'chatgpt');
  const all = texts(g).map(strip).join(' ');
  assert.match(g.intro, /without an account/);
  assert.ok(g.title.length <= 60, g.title);
  assert.ok(g.description.length >= 120 && g.description.length <= 155, `chatgpt: description ${g.description.length}`);
  assert.match(all, /“self-serve troubleshooting won’t help”/);
  assert.match(all, /at least 24 hours after creating the account/);
  assert.match(all, /the change is allowed from 09:05 on Tuesday, and the inbox closes the following Monday/);
  assert.match(all, /We do not help with that/);
  assert.doesNotMatch(all, /bypass|evade|unlimited (free )?(trials|accounts)/i);
  inventedInbox(all, 'chatgpt');
  const words = all.split(/\s+/).length;
  assert.ok(words >= 1300 && words <= 2000, `chatgpt: ${words} words`);
});

test('notion guide is safety-first, offers the no-signup route and refuses limit evasion', () => {
  const g = guides.find((x) => x.slug === 'notion');
  const all = texts(g).map(strip).join(' ');
  assert.ok(g.title.length <= 60, g.title);
  assert.ok(g.description.length >= 120 && g.description.length <= 155, `notion: description ${g.description.length}`);
  assert.match(g.intro, /Do not put a Notion workspace you care about on a temporary address/);
  assert.match(all, /even if they are not Notion users/);
  assert.match(all, /up to 30 hours/);
  assert.match(all, /we do not help with that/);
  assert.doesNotMatch(all, /bypass|evade|unlimited (free )?(trials|accounts)/i);
  // Notion states a code lifetime for workspace deletion, not for login, so none may be claimed.
  assert.doesNotMatch(all, /codes? (expires?|lasts?|is valid)/i);
  inventedInbox(all, 'notion');
  const words = all.split(/\s+/).length;
  assert.ok(words >= 1300 && words <= 2000, `notion: ${words} words`);
});

test('discord guide keeps the old anchors, states the recovery limits and refuses ban evasion', () => {
  const g = guides.find((x) => x.slug === 'discord');
  const all = texts(g).map(strip).join(' ');
  assert.ok(g.title.length <= 60, g.title);
  assert.ok(g.description.length >= 120 && g.description.length <= 155, `discord: description ${g.description.length}`);
  // Other pages and the on-page jump links point at these ids.
  for (const id of ['discord-verification', 'discord-email', 'discord-phone', 'discord-server', 'discord-errors']) {
    assert.ok(g.sections.some((s) => s.id === id), `discord: missing #${id}`);
  }
  assert.match(all, /for 48 hours/);
  assert.match(all, /waiting 24 hours/);
  assert.match(all, /VoIP, burner and landline numbers cannot be used/);
  assert.match(all, /We do not help with either/);
  assert.match(all, /Our reading is/);
  assert.doesNotMatch(all, /bypass|evade|unlimited (free )?(trials|accounts)/i);
  inventedInbox(all, 'discord');
  const words = all.split(/\s+/).length;
  assert.ok(words >= 1400 && words <= 2000, `discord: ${words} words`);
});

test('facebook guide advises a lasting address, states the one-account rule and coaches no second account', () => {
  const g = guides.find((x) => x.slug === 'facebook');
  const all = texts(g).map(strip).join(' ');
  assert.ok(g.title.length <= 60, g.title);
  assert.ok(g.description.length >= 120 && g.description.length <= 155, `facebook: description ${g.description.length}`);
  assert.match(g.intro, /Do not put your Facebook account on a temporary address/);
  assert.match(all, /create only one account/);
  assert.match(all, /one year of inactivity/);
  assert.match(all, /January 15, 2027/);
  assert.match(all, /We do not help with either/);
  assert.doesNotMatch(all, /bypass|evade|unlimited (free )?(trials|accounts)/i);
  // Facebook states no lifetime for its links or codes, so none may be claimed.
  assert.doesNotMatch(all, /(codes?|links?) (expires?|lasts?|is valid)/i);
  inventedInbox(all, 'facebook');
  const words = all.split(/\s+/).length;
  assert.ok(words >= 1400 && words <= 2000, `facebook: ${words} words`);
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

test('twitter guide cites X’s policy and terms, and admits the Help Center was not read', () => {
  const g = guides.find((x) => x.slug === 'twitter');
  const all = texts(g).map(strip).join(' ');
  assert.equal(g.sources.length, 2);
  assert.ok(g.unverified.length >= 4);
  assert.doesNotMatch(all, /\b(x|twitter) (requires|asks for|sends|supports|lets you|allows)\b/i);
  assert.match(all, /We have not reviewed X’s Help Center/);
  assert.match(all, /an email address or phone number/);
  assert.match(all, /do not mention disposable addresses/);
  assert.match(all, /authenticator app or security key/);
  assert.match(all, /alias/i);
  assert.match(all, /ban evasion/i);
  inventedInbox(all, 'twitter');
  const words = all.split(/\s+/).length;
  assert.ok(words >= 1100 && words <= 1700, `twitter: ${words} words`);
});

// Official sources for the edu temp mail page: the .edu records and the student programmes' own pages.
const EDU_OFFICIAL = /^https:\/\/(www\.iana\.org\/domains\/root\/db\/edu\.html|www\.ntia\.gov\/|support\.spotify\.com\/us\/article\/|docs\.github\.com\/en\/education\/|www\.myunidays\.com\/US\/en-US\/terms-of-service|www\.studentbeans\.com\/en-us\/us\/accounts\/info\/terms)/;
const eduTexts = () => [eduGuide.intro, ...eduGuide.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap((b) => b.p ? [b.p] : b.ul ?? b.ol)]), ...eduGuide.faqs.flatMap((f) => [f.q, f.a])];

test('edu guide has depth, unique ids, a real FAQ and only official sources', () => {
  const words = eduTexts().map(strip).join(' ').split(/\s+/).length;
  assert.ok(words >= 1500 && words <= 2000, `edu: ${words} words`);
  assert.ok(eduGuide.description.length >= 100 && eduGuide.description.length <= 200, `edu: description length ${eduGuide.description.length}`);
  const ids = eduGuide.sections.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!ids.includes('faq') && !ids.includes('sources'), 'page adds these ids itself');
  assert.ok(eduGuide.faqs.length >= 6 && eduGuide.faqs.every((f) => f.q.endsWith('?') && f.a.length > 60));
  for (const s of eduGuide.sources) assert.match(s.url, EDU_OFFICIAL, s.url);
  const cited = new Set(eduGuide.sources.map((s) => s.url));
  const inline = new Set(eduTexts().flatMap((t) => [...t.matchAll(/href="(https?:[^"]+)"/g)].map((m) => m[1])));
  for (const href of inline) assert.ok(cited.has(href), `${href} used inline but not in sources`);
  for (const url of cited) assert.ok(inline.has(url), `${url} listed but never linked inline`);
});

test('edu guide never offers .edu addresses or a way around student checks', () => {
  const all = eduTexts().map(strip).join(' ');
  assert.match(all, /does not provide \.edu email addresses/);
  assert.match(all, /veqla\.com/);
  assert.match(all, /“postsecondary institutions accredited by one of the agencies on the Department of Education list/);
  assert.match(all, /“falsify any element of Verification\.”/);
  assert.match(all, /“Impersonate others or misrepresent your consumer group status”/);
  assert.match(all, /gives no method for getting a school address you are not entitled to/);
  assert.doesNotMatch(all, /\b(we|InboxForNow) (offers?|provides?|gives?|generates?) (a |free )?\.edu/i);
  assert.doesNotMatch(all, /bypass|evade|fool the|unlimited (free )?trials|automated reader|could not (read|load)|unable to read/i);
  inventedInbox(all, 'edu');
});

test('signup testing guide covers the QA subtopics, states that attachments are dropped and cites only reviewed sources', async () => {
  const page = await readFile(new URL('../src/pages/guides/testing-signup-emails.astro', import.meta.url), 'utf8');
  for (const id of ['alias', 'delivery', 'links', 'rendering', 'attachments']) {
    assert.ok(page.includes(`id:'${id}'`) && page.includes(`<section id="${id}">`), `testing guide: ${id}`);
  }
  assert.match(page, /InboxForNow drops attachments\./);
  assert.match(page, /lasts 7 days/);
  assert.match(page, /24 hours after it arrives/);
  assert.match(page, /“must either pass SPF or be correctly signed with DKIM\. Emails that fail both checks are rejected\.”/);
  const allowed = /^https:\/\/(www\.rfc-editor\.org\/rfc\/|support\.google\.com\/a\/users\/answer\/|developers\.cloudflare\.com\/email-service\/|github\.com\/(axllent\/mailpit|KSIVA1\/temp-email\/))/;
  // Only the markup: the frontmatter holds a sample email whose example.com link is not a citation.
  for (const [, href] of page.slice(page.indexOf('<GuideLayout')).matchAll(/href="(https?:[^"]+)"/g)) assert.match(href, allowed, href);
});

// People search "temp mail for <site>" far more than "temporary email for <site>". X and GitHub keep the default
// title as the comparison group until the January 2027 review.
test('every guide except X and GitHub leads its title with the searched phrase', () => {
  for (const g of guides) {
    if (g.slug === 'twitter') { assert.equal(g.title, undefined); continue; }
    assert.match(g.title ?? '', /^Temp (Mail|Email) for /, `${g.slug}: title`);
    assert.ok(g.title.length <= 60, `${g.slug}: title ${g.title.length}`);
  }
});

test('no page repeats the retired ten-minute, single-tab or unqualified IP-log claims', async () => {
  const { readdir } = await import('node:fs/promises');
  const src = new URL('../src/', import.meta.url);
  const retired = [
    /(starts? (with|at)|begins? (with|at)|opens with|lasts( only)?) (10|ten) minutes/i,
    /\+ ?24 hours<\/strong>/i,
    /keep (this|the|that|the original) tab open/i,
    /no IP log|not intentionally log/i,
  ];
  for (const file of await readdir(src, { recursive: true })) {
    if (!/\.(astro|ts)$/.test(file)) continue;
    const text = await readFile(new URL(file, src), 'utf8');
    for (const claim of retired) assert.doesNotMatch(text, claim, file);
  }
});
