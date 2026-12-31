# CRISP legal policy review — 31 December 2026

Scope: public /terms, /privacy and /cookies (website main baseline 95fd6029e926bc423cae0929709c473ff49d8693; application baseline 65b6481d3734e7c51ef11a6eb9d27be1ad9fc1c0). Code and policy review by three independent reviewers; this is not a legal opinion, certification, or clearance to open self-service checkout. No changes to existing subscriptions, production data, payment products or publication controls. Prior policy versions remain in Git. Keep accepted customer orders and prior terms available to those customers.

## Changes
- Removed contradictory public no-charge plan wording; aligned with the founder-approved monthly first-50 offer and grandfathering while continuously active, agreed allowances, cancellation, refunds, affirmative paid add-ons, private invite-only access, and existing agreements.
- Added proportionate immediate emergency suspension, cause-based termination, reasonable notice and cure, ordinary discontinuation and unused prepaid fee refunds when CRISP ends access early for its convenience. No arbitrary prepaid-service forfeiture; preserve statutory rights.
- Clarified account responsibility, limited content licence, confidentiality, provider dependencies, AI error/rights and no outcome guarantees, authorisation/approval/publishing distinctions, B2B liability limits and carve-outs, narrower third-party claim allocation, dispute venue and non-retroactive updates.
- Privacy: separate website/account controller and workspace processor roles; categories, sources, purposes and legal grounds by jurisdiction, data transfers, retention criteria, security, rights, AI/connected providers and Google data limitations. No new blanket consent, general model training right or unverified transfer instrument.
- Cookies: explicit website opt-in and refusal, device storage names, optional provider measurement and attribution; disclosed app-specific legacy controls and gaps without claiming shared consent or universal suppression. No web analytics code changed.

## Verified source evidence
Website: src/lib/analytics.ts, src/lib/attribution.ts, src/components/crisp/ConsentProvider.tsx, src/lib/access-request.ts, RequestAccessForm.tsx. The enquiry form sends email, optional note and UUID via Resend to a fixed enquiries inbox; not a newsletter signup. Website preference is local storage (no programmed expiry). Website consent gates optional measurement in the current implementation. Attribution is conditional on selling and consent, validity 90 days on read, not guaranteed physical deletion on date. Withdrawal is not evidence that previously set vendor cookies were erased.

Application: src/components/CookieConsent.tsx (Accept-only, local storage cookie-consent); src/components/Analytics.tsx (conditional Vercel/GA, pathname + query); src/app/layout.tsx (Speed Insights mounted independently of consent; appearance/navigation local preferences). Supabase auth/session and membership; src/app/auth/callback/route.ts; src/lib/intelligence/context.ts, src/lib/intelligence/pipeline.ts, src/lib/llm/providers/openai.ts, src/lib/media/openaiImage.ts; Tavily src/lib/research/search.ts; Search Console/GA read-only authorisations src/lib/campaigns/googleAuth.ts and searchConsole.ts; Cloudinary src/lib/cloudinary.ts; CMS providers src/lib/destinations/providers/payload.ts; existing Stripe checkout closed, webhook retained src/app/api/checkout/route.ts, src/app/api/stripe/webhook/route.ts; residual conditional Make/Airtable paths src/app/api/onboarding/route.ts and src/app/api/content-brief/route.ts. No customer records or live credentials accessed. Runtime provider configuration, regions, retention periods and upstream training settings are not exhaustively verified.

## Required before accepting new paying customers / processing customer data in regulated scopes
1. Confirm ABL International FZE's registered business address, licence number and current licensing authority/free-zone jurisdiction from its licence. Obtain qualified UAE commercial/privacy counsel review, including Arabic e-commerce disclosures and contract language, claimed founding promotion/permit requirements, applicable federal/free-zone data rules, and mandatory consumer remedies. Don't infer licence authority from company name.
2. Assess the actual client jurisdictions and business/consumer status; get local advice on EU/UK rights and representatives, EU Data Act switching where in scope, Australian protected small-business terms, US subscription/consumer rules and tax/VAT. Maintain existing checkout hold #220. No live price changes.
3. Before enrollment/purchase, ensure the app presents the exact versioned terms, records affirmative assent with account/time/version, separate privacy notice, and tracks accepted plan/limits/price and notices. Current direct registration does not record terms assent (src/app/sign-in/SignInClient.tsx). Do not infer assent from an existing login or this publication.
4. Implement and verify a privacy-preserving app consent mechanism giving equal refusal and withdrawal; gate Speed Insights and configured optional analytics, prevent analytics from collecting sensitive paths/query parameters, confirm actual network and storage behaviour including repeat/withdrawal. Website acceptance is separate from app settings. This is operational work, not cured by a notice.
5. Establish and verify data inventory/processing records, actual provider list and regions, DPAs/subprocessor authorisations and transfer mechanisms, Google Limited Use requirements, controller/processor role allocation and international transfers (including UK/EU representation where applicable), vendor account retention/training settings. Do not send workspace data that requires special safeguards before they exist. Confirm legacy Make and Airtable paths retired or individually documented.
6. Document and rehearse data subject rights, backup lifecycle/retention, customer export and deletion, and incident notification. Meta deletion callback/status may acknowledge partial failure; do not assert universal deletion from that mechanism. Confirm privacy/legal mailboxes monitored and assign an accountable responder. Establish verified data deletion receipt and records. No production data modifications or migrations authorised.
7. Assess consumer disclosures and withdrawal, licence/promotion, clear plan limits, paid-order terms and cancellation lifecycle, tax and mandatory refund rights before opening checkout. Obtain professional liability/cyber insurance advice separately if appropriate; no purchasing authorised.

## Official references reviewed
- UAE Federal Decree by Law No. 45 of 2021 on personal data protection: https://uaelegislation.gov.ae/en/legislations/1972
- UAE Federal Law No. 15 of 2020 on consumer protection, arts 21, 25–26: https://uaelegislation.gov.ae/en/legislations/1455
- UAE Cabinet Resolution No. 66 of 2023, arts 31 and 34: https://uaelegislation.gov.ae/en/legislations/2157
- UAE Civil Transactions Law: https://uaelegislation.gov.ae/en/legislations/4011
- EU GDPR: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- EU Data Act: https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained
- UK ICO storage/access and consent: https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-comply-with-the-pecr-rules/
- UK CMA fair contract guidance: https://www.gov.uk/guidance/writing-a-fair-contract-for-customers
- Australian ACCC business contracts and unfair terms: https://www.accc.gov.au/business/selling-products-and-services/contracts
- Australian OAIC privacy notices: https://www.oaic.gov.au/privacy/your-privacy-rights/your-personal-information/what-is-a-privacy-policy
- US FTC truthful privacy and security: https://www.ftc.gov/business-guidance/resources/marketing-your-mobile-app-get-it-right-start
- US FTC online recurring subscriptions: https://www.ftc.gov/business-guidance/blog/2016/09/negative-options-make-them-positive
- Google API Services User Data Policy: https://developers.google.com/terms/api-services-user-data-policy
- GA4 cookie durations: https://support.google.com/analytics/answer/11397207
- Vercel Web Analytics: https://vercel.com/docs/analytics/privacy-policy
- Vercel Speed Insights: https://vercel.com/docs/speed-insights/privacy-policy

Status: updated public draft for founder-authorised publication; legal and operational launch gates remain open.
