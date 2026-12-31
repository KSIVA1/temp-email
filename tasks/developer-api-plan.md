# Plan: developer API and Playwright helper

Status: stage 1 built on `feature/developer-api`, switched off by default. Written 2026-12-31.

## Goal
Someone testing their own app's signup email goes from landing on `/developers/` to a passing Playwright test without creating an account.

```ts
import { test, expect } from 'inboxfornow/playwright';

test('signup sends a working code', async ({ page, inbox }) => {
  await page.goto('/signup');
  await page.getByLabel('Email').fill(inbox.address);
  await page.getByRole('button', { name: 'Sign up' }).click();
  const mail = await inbox.waitForMessage({ subject: /verify/i });
  await page.getByLabel('Code').fill(mail.otp!);
  await expect(page.getByText('Welcome')).toBeVisible();
});
```

## Decisions
1. **Receiving domain: Siva to choose.** One separate `.com` for the API only, short and neutral, not resembling another brand, without temp/trash/disposable/fake or "inboxfornow". Rejected: `veqla.com` (API abuse could get the consumer domain blocked) and a subdomain of `inboxfornow.com` (puts the brand domain on blocklists).
2. **Sender list: optional (decided 2026-12-31).** A key may name up to 5 sender domains; subdomains match and other mail is refused. Naming them raises the daily limits. It is not proof of ownership, so the quotas still matter. A list cannot be cleared on a day when the key has used more inboxes than an unlisted key may.

## Prerequisite
Turnstile must be live. It is the only thing stopping scripted key creation, so the API issues no keys while the Turnstile secret is missing.

## API
Base: `https://api.inboxfornow.com/v1`. Auth: `Authorization: Bearer ifn_...`.

| Call | Purpose |
|---|---|
| `POST /v1/keys` | Create a key. `turnstileToken`, optional `allowedSenders` |
| `PATCH /v1/key` | Change `allowedSenders` |
| `POST /v1/inboxes` | Create. `ttlSeconds` 60-86400, default 3600 |
| `GET /v1/inboxes/:id/messages` | List |
| `GET /v1/inboxes/:id/messages/wait?timeout=25&after=<messageId>` | Hold until a message arrives. On timeout `message` is null and `refused` says why, if we turned mail away |
| `DELETE /v1/inboxes/:id` | Delete early |
| `GET /v1/usage` | Quota used and remaining |
| `DELETE /v1/key` | Revoke this key and delete its inboxes |

- A message returns `from`, `subject`, `text`, `html`, `otp`, `links`, `receivedAt`. `links` holds original URLs; today's stored links point at `/r?u=`, which would break tests.
- Errors use one shape, `{ error: { code, message } }`. 429 includes `Retry-After`.
- Receive-only, no attachments, no custom local parts in v1.

## Keys and limits
- Created on `/developers/` behind Turnstile. No account or email. Shown once; only a SHA-256 hash is stored. A lost key is replaced, not recovered.
- Limits per key: 20 inboxes and 100 messages a day; 200 and 1,000 with a sender list. 20 live inboxes either way. 300 requests a minute. Per key rather than per IP, because CI runners share IPs.
- Key creation: 3 per visitor per day, using the existing salted-hash limiter.
- Keys unused for 90 days are deleted.
- `API_ENABLED` switch and a global cap of 20,000 inboxes a day, so the API can be stopped without touching the consumer site.

## Data changes (migration 0004)
- `api_keys`: id, key_hash (unique), allowed_senders, created_day, last_used_day. Revoking deletes the row.
- `api_usage`: key_id, day, inboxes, messages
- `inboxes`: add nullable `key_id`, `refused_sender`, `refused_reason`; `messages`: add nullable `body_text`, `links`
- `domains`: add `pool` (`consumer` or `api`). `pickActiveDomain` must filter by pool, or the web app would hand out API addresses.
- Fix the recipient lookup in `email.ts`: `lower(local_part)` cannot use the index, so each email scans the table. Issued addresses are already lowercase.
- Consumer routes must refuse inboxes that have a `key_id`, and API routes must refuse other keys' inboxes.

## Stages
1. **Core API.** Migration, lookup fix, keys, quotas, routes, sender check.
   Done when: tests cover cross-key access, revoked keys, each quota, refused senders and pool separation; the flow passes on a local Worker with real D1.
2. **Domain.** Register, add the zone, email routing, insert as `pool='api'`. `infra/` scripts already do this but read a single `receivingDomain`, so they need a list.
   Done when: MX resolves and a real email arrives through the API.
3. **Client.** One MIT npm package in `packages/inboxfornow`: `inboxfornow` (client, no dependencies) and `inboxfornow/playwright` (fixture that creates and deletes an inbox per test).
   Done when: a sample app's signup and reset tests pass in GitHub Actions, in parallel, against production.
4. **Docs and launch.** `/developers/` with key creation, quick start and limits; terms and privacy updates; link from the signup-testing guide; public example repository.
   Done when: a clean machine reaches a passing test using only the docs.
5. **MCP server, only if stage 4 gets use.** `create_inbox`, `wait_for_message`, `delete_inbox`. Email text is untrusted input to an AI agent and must be labelled that way.

## Privacy and terms copy
- Privacy: key hash, sender domains, created and last-used days, daily counts (90 days), and the domain of the last refused sender, kept until the inbox expires.
- Terms: the API is for testing applications you control; bulk third-party accounts are prohibited; keys may be revoked.

## Measure
- Main metric: keys that receive mail in two or more separate weeks. Test-suite inbox counts are easy to inflate.
- Review 30 days after launch. Proposed bar: 25 such keys. Below 10, stop at stage 4 and talk to users before building MCP or paid tiers.

## Not in this plan
Billing, teams, webhooks, bring-your-own-domain, SMS, other languages. Paid limits come after the 30-day review.

## Risks
| Risk | Response |
|---|---|
| API domain gets blocklisted | Expected in time. Users test their own apps and can allow it. The consumer domain is unaffected |
| Bots farm keys | Turnstile, 3 a day, lower limits without a sender list, global cap, off switch |
| Load on D1 from waiting requests | One indexed read a second, 25-second limit, per-key live inbox cap; load-test in stage 1 |
| Established rivals | Compete on time to first passing test, not features |
