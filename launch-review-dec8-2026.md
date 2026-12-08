# FleetOS launch review — December 8, 2026

## Verdict
**Web FAIL for release readiness; iOS BLOCKED; Android BLOCKED.** Successful limited web checks do not certify billing, settlement, IFTA or native workflows. No publication, charges, new accounts, emails, database writes or historical changes were performed.

## Revisions and deployment
- Current checkout baseline: `9e63c3adf577d91aa29d2385425a8cf728bde744`; latest baseline change is generated preview auth storage, not settlement implementation.
- Publish service confirms live `app.navaroad.com`: `ce61981f5840f37a7a65201eb127600ab3b661b4`, published October 17 at 22:55:38 UTC. No later release confirmed.
- No open, accepted or deleted drafts returned. Main preview shares the live database. No verified disposable test database or native build exists here.
- This report and the dashboard repair are subsequent source-only changes; final repair commit is recorded in repository history, not deployed.

## FIXED in release candidate
- `src/lib/home-dashboard.functions.ts`: all **17 company-owned queries** now explicitly filter the membership-resolved company. Previously RLS allowed legitimate multi-company members to see combined records, contradicting a single-company dashboard. Public road alerts remain global; no record changes.
- `src/lib/home-dashboard.test.js`: mocked multi-company data source checks each filter and verifies truthful zero revenue, settlements, trucks, recent loads and seven-day revenue for an empty selected company. Initially failed on an incorrect expected query count (16); corrected to actual 17, retest passes.
- Home page receives its own app-specific sharing metadata; architecture rule and roadmap updated. No redesign.

## VERIFIED, with limits
- Existing AI route checks read-only status and `ai_assistant` entitlement before body/message persistence, fleet context and gateway. **19 existing tests pass, 32 assertions**; blocked route mock proves 402/403 with zero downstream side effects. Existing source repair was not repeated. These are mocked authorization tests, not live unpaid-customer requests.
- Dashboard regression: **1 test passes, 26 assertions**, run separately to prevent unrelated route module mocks leaking between suites.
- Browser: **8 auth checks**, local and production, both signin/signup, desktop 1280×1800 and mobile 390×844: HTTP200, correct selected tabs, no page errors or horizontal overflow. Screenshots inspected. No account was created. Clean auth rendering does not prove an earlier outage resolved.
- Signed-in owner local `/home`: existing owner session restored; page shows fleet activity and historical settlements, financial zeros where no current-period records exist, no page errors. This is a real existing-company read, not demo data. Mock tests separately verify multi-company/empty-company conditions. No payment or AI request initiated.
- Automatic build/type validation latest observed at 09:17:33 UTC: **build OK**. Manual production build/typecheck not run because platform workflow runs those automatically; clean production hydration only tested against the older deployed revision.
- Live read-only database inspection now returns **3 companies**, not the older two-company baseline: Small Fleet active with no Stripe/payment method, owner is **server-verified super admin**; two Owner Operator pre-checkout trial rows, null Stripe and trial dates, both database read-only. No inference that any is paying. No company changed or created by this work.
- Live provisioning creates NULL trial dates/read-only onboarding. Live trial write gate requires a Stripe subscription plus future trial end; expired/suspended/cancelled/past_due are read-only. `company_has_feature` reads plan entitlement. Load/settlement read policies require company membership plus user/permission scope. No destructive RLS tests performed.
- Historical counts observed: **2 settlements, 0 IFTA entries**; preserved. No historical discrepancy recalculation or correction performed.

## BLOCKED / outstanding defects
1. **Live unpaid AI protection remains absent in deployed revision**: `git show ce61981:src/routes/api/chat.ts` lacks the source guard. Separate release approval is necessary; do not launch until source fixes are released and verified.
2. **Stripe-before-trial end-to-end remains unverified**: no isolated customer signup → checkout → signed webhook → trial → dashboard → cancellation performed. Live-only billing remains untouched. A Stripe test-mode exercise must be isolated, use test catalog/secrets, and never switch the shared live integration. No verified isolated environment or test configuration exists here. Card-required/$49 monthly/7-day source terms remain unchanged; annual checkout not introduced.
3. **Settlement correction not implemented**: existing writer uses gross pay/deductions, readers use gross revenue, and list is capped at 500. Full delivered-load/itemized/status/payment/export reconciliation, duplicate-event protections, finalized locks, manual edits, permissions, partial payments and >500-report tests are not certified. Nine approved cases are acceptance requirements, not tests falsely claimed as run: 1500−100=1400; 3275−1075=2200; 2800−0=2800; 3650−450=3200; 3000−590=2410; 0−0=0; 500−650=−150; 1234.56−123.45=1111.11; 1500−1500=0.
4. **IFTA isolation tests not run**: live `sync_ifta_from_trip` replaces trip-linked entries and copies company/vehicle/driver attribution; presence of a definition alone is not proof of trigger wiring or correctness. No synthetic multistate create/update/repeat writes made to the shared production database. Exact state totals, dedup and report agreement remain unverified.
5. **Safety-feed freshness**: signed-in Home shows three active road alerts approximately 185 days old. No new safe-score/freshness rule invented; current GPS/geocoding/hazard/weather workflows and missing-feed score need focused acceptance testing before safety claims.
6. **Core mutations not smoke-tested**: load create/edit, driver/fleet writes, settlement exports and billing cancellation need an isolated environment; no writes to customer rows made for test coverage.
7. **Security not certified clean**: reviewed existing scan (not a new full security run). Reported hazard-vote read exposure and broad public hazard/catalog reads require classification; not all broad public reads are defects. No unrelated policy changes.

## December 8 outage correlation
- Owner-supplied baseline: 29 app timeouts, 2 HTTP502, 1 HTTP503 versus 287 successful separate public-site checks.
- CLI published requests (5xx), published error logs and all deployed slow requests (≥10 seconds), window 00:00–09:14 UTC December 8: **no records returned**. This does not disprove external outages or establish their cause. Front-door failures may precede application telemetry.
- Exact Director request timestamps, URLs, durations, monitoring identifiers and host/deployment response receipts were not available in this repository or tools. Preserve external monitoring history; no alert/history suppression. Later HTTP200 auth checks do not close these incidents.

## Native platforms
| Platform | Status | Build/device | Steps/result |
|---|---|---|---|
| Web | FAIL (launch), limited smoke PASS | RC source/local Chromium and old live release | Auth matrix and signed-in Home passed; billing/financial/safety full flows outstanding |
| iOS | BLOCKED | No Rork access, build receipt or device verified | MO typed-place/geocoding, known-coordinate GPS, denied/unavailable GPS, timestamps, missing-feed scores and core workflows not executed |
| Android | BLOCKED | No Rork access, build receipt or device verified | Same platform-specific checks not executed |

No service/app created, simulator paid time assumed or store submission initiated. Mobile web is not a native build test.

## Budget and approvals
- Workspace balance at start: **749.32 credits**, not an authorized task budget. No prior settlement credit approval found in available history; roadmap still marks it blocked for >20-credit estimate.
- Current request recorded cost at 09:17:39 UTC: **2.30 credits, provisional**; excludes app running costs and other chats. Final amount is not available until this request closes. No exact remaining approved allowance can be claimed because no numeric allowance was supplied.
- Smallest additional settlement tranche: **estimated 8–12 credits** for isolated setup verification, exact-decimal model/proposed additive schema and the nine focused acceptance tests only; not full settlement completion. Approval needed: “Approve up to 12 additional credits for the isolated settlement tranche; no production writes or release.” Cost is an estimate, not an enforced platform cap. Creating an isolated draft also requires explicit approval under workspace preference.
- Full settlement workflow and regression scope likely **25–40 additional credits**, subject to findings and isolation availability; not started. Existing prior financial approval does not imply this credit approval. Historical correction remains separately prohibited.
- Owner-only gates: approve isolated draft/test setup and scoped budget; provide existing authorized Rork access/receipts/time; provide Director outage receipts; separately approve release after retesting. No real card requested or used this turn.

## Handoff and rollback
- Existing Director launch task `4d194db6-cc57-4f81-8085-5f9f309afe28` was not addressable: available task API requires a system-prefixed start-result ID, not an external UUID. No task was resumed or new agent started. This durable repository report is the fallback handoff.
- MN technical readiness remains withheld; PC marketing and Melody platform-specific promotion approval are separate gates, not issued here. No campaigns.
- Rollback: restore only the dashboard source, its new regression test and Home metadata from the parent revision if needed; no database rollback or historical corrections required because no writes occurred.
- Excluded product scopes and the independent Hostinger website were untouched.