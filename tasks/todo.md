# Developer API, stage 1 (plan: tasks/developer-api-plan.md)

- [x] Migration 0004, domain pools, indexed recipient lookup
- [x] Keys, quotas, `/v1` routes, optional sender list, off switch
- [x] Consumer routes cannot reach API inboxes, and the reverse
- [x] Tests run the real migrations on SQLite instead of a hand-written fake
- [x] End-to-end and load check on a local Worker with D1
- [x] Commit, push and deploy, switched off
- [x] Fix from the follow-up review: sanitizer bypass, slow parsing of hostile mail, sender-list quota gap
- [ ] Siva chooses the API domain, then stage 2

## Review
- Worker tests 61/61, mail fixtures 6/6, typecheck clean.
- Local D1: migration 0004 applied over existing data; an older inbox still opened.
- 171 concurrent waits on 57 inboxes all received their message: median 0.2 s, slowest 1.1 s after sending. Local only; not a measure of production D1.
- The sanitizer bypass predated this release and let a crafted email run code in the reader. Checked in Chrome before and after; realistic emails render the same.
- Follow-up worth doing: the site's CSP still allows inline scripts, so the sanitizer is the only barrier.
- `API_ENABLED` stays "0" until Turnstile and the API domain are live.

# Release: seven-day addresses, no stored IPs, working Turnstile, rejection counts

## Product rules
- Default address: 7 days, remembered by this browser (localStorage), renewable to 7 days ahead while live.
- 10-minute address: this tab only (sessionStorage), extendable to 24 hours ahead. For shared computers.
- Every message is deleted 24 hours after it arrives, or with its inbox if sooner.
- No raw IPs at rest: hourly limiter keyed by HMAC(daily random salt, IP); rows and salts purged by cron.
- Rejected mail is counted per day and reason. No address, sender or content is recorded.
- Clients that send no `ttlSeconds` still get 10 minutes, so either half can deploy first.

## Work
- [x] Worker: lifetimes, message TTL, IP hashing, purge, outcome counts, migration, tests
- [x] Session store: browser/tab scopes, reopen from history, tests
- [x] UI: lifetime controls, Turnstile token flow, idle polling backoff, `/?new=1`
- [x] Copy: every 10-minute / 24-hour / no-IP-log claim, with guard tests
- [x] End-to-end check against a local Worker and D1
- [x] Delete stored IP rows in production

## Rollout order (Turnstile must not be enforced before the new frontend is live)
1. Merge to main: migration, Worker and frontend deploy.
2. Create the Turnstile widget and set the `PUBLIC_TURNSTILE_SITE_KEY` repository variable, then rebuild the frontend.
3. Confirm the live page sends a token, then `wrangler secret put TURNSTILE_SECRET_KEY`.
4. Confirm `rate_limits` holds no raw IP keys.

## Review
- Stored IP rows: 5,521 deleted in production on 2026-12-31. The deployed Worker still writes raw IPs until this release ships; migration 0003 and the hourly purge remove those too.
- D1 Time Travel can restore deleted rows for up to 30 days (7 on the free plan). It cannot be turned off, so the privacy policy says so.
- Verified against a local Worker, real D1 migrations and the email handler, then in Chrome with the production CSP and Turnstile test keys.
- Also fixed: the "Recently used" list was never styled (scoped CSS on injected markup).
- Deployed 2026-12-31 (4debca1). Migration applied; only hashed limiter keys are stored.

## Waiting on Siva
- [ ] REMINDER: create the Turnstile widget (inboxfornow.com, inboxfornow.pages.dev, Managed). Neither Cloudflare login here has Turnstile edit rights. Until then there is no bot check. Then: set the site key variable, rebuild, confirm tokens, set the Worker secret.
