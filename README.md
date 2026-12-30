# CRISP website

Marketing website for [crisp.you](https://crisp.you), built with the Next.js App Router. The site runs with static content when the optional website-owned Payload CMS is disabled.

## Run locally

Use Node `24.22.3` from [.node-version](.node-version) and install the locked dependencies with `npm ci`.

```sh
npm run dev
npm run lint
npm run typecheck
npm run verify:routes
npm run test:content
npm run test:commercial
npm run test:cms
npm run build
```

Open [localhost:3000](http://localhost:3000). Environment variable names are in [.env.example](.env.example).

| Check | What it covers |
| --- | --- |
| `npm run verify:routes` | Every address, section link and file from the previous website, the sitemap and both llms files. Add `BASE_URL=http://localhost:3000` to request them from a running production build |
| `npm run test:content` | Statuses come from one place, unsupported claims stay out, and articles have sources |
| `npm run test:commercial` | The launch switch, plan catalogue rules, campaign details and both versions of the wording |
| `npm run test:access`, `test:ascent`, `test:cms` | The request form, the scroll story and the CMS rules |
| `npm run cms:rehearse` | Migrations and CMS tests against a temporary database |

## Where things are

| To change | Edit |
| --- | --- |
| What CRISP can and can't do yet | `src/content/roadmap.ts`. Every page, `/llms.txt` and the structured data read from it. Change a status only with evidence, and update the date |
| Addresses, summaries and modification dates | `src/content/routes.ts` |
| Articles | `src/content/blog.ts` and `src/content/blog-extra.ts` |
| Solution, comparison and feature pages | `src/content/landing-pages/` |
| Legal pages | `src/content/legal-pages.ts`, only with approved wording |
| Whether the site is selling, and every button that depends on it | `src/config/commercial.ts`. See [commercial launch](docs/COMMERCIAL-LAUNCH.md) |
| Prices, plans and allowances | Nowhere here. They come from the application’s approved catalogue |
| Old section links | `src/content/legacy-anchors.ts`. The frozen record is `scripts/live-inventory.mjs` |

More: [release steps](LAUNCH_CHECKLIST.md), [commercial launch](docs/COMMERCIAL-LAUNCH.md), [CMS runbook](docs/PAYLOAD.md) and [content API](docs/CONTENT-API.md).

## Website enquiries: launch and recovery

The public website has one form, for launch access and general questions, at `/contact#request-access`. Until the site is selling, the main button on every page leads there. Afterwards it stays as the way to contact us. It collects a reply address and, optionally, one business goal (up to 1,200 characters). It does not create a product account, customer subscription, mailing-list contact or CMS lead. Privacy/legal email links open the visitor's email client. Optional analytics record interaction events after consent, never the reply address, note or enquiry reference. Declining analytics does not prevent a request.

**Delivery.** Keep the existing Resend account and its verified sending domain; make a separate domain-restricted sending-only credential for this website if one doesn't already exist. Do not share a broad application key or reconfigure the application's sending. In the website's Vercel project, set these server-side values:

| Variable | Value |
| --- | --- |
| `WEBSITE_ACCESS_DELIVERY_ENABLED` | `true` |
| `WEBSITE_ACCESS_DELIVERY_URL` | `https://api.resend.com/emails` (exact, no query string) |
| `WEBSITE_ACCESS_DELIVERY_TOKEN` | Sensitive: the website sending-only key |
| `WEBSITE_ACCESS_DELIVERY_FROM` | A mailbox on the account's verified sending domain; optional display name, e.g. `CRISP <website@your-verified-domain.example>` |
| `WEBSITE_ACCESS_DELIVERY_PREVIEW_TEST` | `true` **only** for the protected, trusted `release/crisp-launch` Preview; absent in Production and all other previews |

The handler pins the Resend URL; no generic relay is enabled, even locally. Run `npm run test:access` for offline provider tests. Historical private QA scripts that configured a local HTTPS relay are not compatible: use a test-only fetch mock for Resend and a synthetic message ID, not a runtime relay switch. For an enabled hosted Preview the code also checks Vercel’s system `VERCEL_GIT_COMMIT_REF` is exactly `release/crisp-launch`. If that system variable is unavailable, delivery stays off.

Scope **all** preview variables, especially the secret, to that trusted branch; never to untrusted PR builds. After configuring Preview, redeploy from the verified SHA. Submit one approved synthetic enquiry to the fixed team address `enquiries@crispdigital.io`. Confirm HTTP 202, matching on-screen reference and [TEST] subject, provider event, then actual mailbox receipt, Reply-To and legibility with images blocked. Do not include real customer information. Do not rely on a provider dashboard event as evidence a member of the team received it. After proof, remove the test override and secret from the Preview scope when no longer required; redeploy or retire the test deployment per normal release controls. Only after the release decision, apply the first four settings independently in Production and redeploy. Test the canonical production contact flow with one authorised submission. Never paste key values in chat, tickets, logs or this file.

**Acceptance and ownership.** The mail has inline CRISP colours, accessible text and HTML, a request reference and the visitor's Reply-To; there is no tracking pixel, attachment or automatic reply to an unverified address. The on-page reference means the sending service accepted the request, **not** mailbox delivery, human review or granted account access. The monitored enquiries mailbox is the launch record; the site does not retain the submission in a durable CRM or recover a rejected message from a local database. Check Resend delivery/bounce events and spam/quarantine when investigating a missing request; answer manually from the team inbox. Do not replay ambiguous requests automatically. Use the reference to reconcile duplicates; never export enquirers into marketing by default.

**Analytics.** Mark `access_request_accepted` as the key event in Google Analytics. It's sent once, only after the endpoint confirms acceptance, and only when the visitor has accepted analytics. It never carries the email address, the note or the request reference. Hosted previews send no analytics.

**Retries and protection.** Resend reuses a matching idempotency key for 24 hours; the open form keeps the same key while the email and note are unchanged. Reloading, changing the details, switching channels or retrying later is not covered. Invalid/limited/unconfirmed submissions are never counted as accepted. The honeypot and per-instance limit (five distinct requests per recognised client IP per ten minutes) are not durable global abuse protection; do not enable an unauthenticated outbound autoresponder. Roll back capture using `WEBSITE_ACCESS_DELIVERY_ENABLED=false` then redeploy; confirm the page offers the direct email fallback and does not claim submission. Do not disable mail for the core app.
