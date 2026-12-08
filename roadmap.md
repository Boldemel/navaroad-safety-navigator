# Roadmap

- [x] Dec 8 scoped repair: 17 explicit company dashboard filters; regression covers multi-company caller and zero records; 19 existing billing/AI tests plus 1 dashboard test pass; signed-in owner Home reads back without errors
- [x] Dec 8 release verification: production ce61981 (Oct 17); RC baseline 9e63c3a; eight local/live desktop/mobile auth checks pass; Small Fleet owner is server-verified super admin, left unchanged
- [ ] Dec 8 release gate: unpaid AI guard and onboarding source not deployed; separate production release approval required
- [ ] Dec 8 settlement/IFTA mutation tests: no isolated draft/database exists; settlement budget approval still absent; preserve two settlements and all historical rows
- [ ] Dec 8 outage correlation: supplied 29 timeouts/2 HTTP502/1 HTTP503 have no matching returned server telemetry; Director timestamp/request receipts needed
- [ ] Dec 8 native verification: existing Rork access, build receipts, devices and included time not supplied; iOS/Android BLOCKED
- [x] Dec 8 durable launch review evidence: launch-review-dec8-2026.md; external Director task not addressable by available task tool

- [x] Oct 23 chat safety: POST /api/chat checks caller-company read-only and ai_assistant entitlement before message/context/AI work; 402/403 denials, fail-closed lookup errors, verified super-admin exemption; focused mock tests

- [x] Oct 23 company INSERT safety: replace owner client INSERT policy with super-admin-only, normalize nonprivileged INSERT defaults to pre-checkout, require Stripe subscription plus future trial end in DB/server response; no customer rows changed
- [ ] Auth #418 root cause: not reproduced in clean desktop/mobile production/local tests; no speculative fix claimed

- [x] Oct 23 follow-up: verify commit ce61981, all 12 FleetOS links, live marketing failures, marked contact submission, and deployment evidence; report blockers
- [x] Verify public website and live FleetOS signup/sign-in destinations
- [x] Repair FleetOS landing-page software links without redesign (confirmed live on app.navaroad.com Oct 23)
- [x] Test desktop/mobile software CTA flows and marked public contact submission
- [ ] Public navaroad.com CTA repairs: blocked by separate website source/hosting access, absent from this project and accessible workspace projects
- [ ] Confirm live Stripe-before-trial onboarding: authenticated checkout/banner flow unverified Oct 23; owner-controlled card test required
- [ ] Public contact delivery readback/notification and test cleanup: blocked by separate website backend access

- [x] Launch blocker 1 (Critical): lock company billing fields from client updates
- [x] Launch blocker 2: Stripe hardening + Owner Operator $49 price
- [x] A) Super-admin / role security + two-company isolation test
- [x] B) ELD credential security (encrypted)
- [x] C) Plan limit enforcement (trucks/users)
- [x] D) Marketing claim alignment
- [x] E) Core production QA (all routes load; new-owner role fix)
- [x] F) Legal/privacy consistency
- [x] G) Final audit report
- [ ] Owner: real-card trial checkout test (owner action)
- [ ] Owner: approve updated public prices/claims and Terms billing section (legal review recommended)
- Post-launch: email/SMS notifications, annual Stripe prices, consent-based member invites, external ELD/load-board, API/SSO
- [x] Stripe-before-trial: remove local trial grant, normalize test account, gate pre-checkout access
- [x] Home dashboard: replace hardcoded demo data with real company-scoped queries + empty states
- [x] Verify: no free local trial, $49 checkout reachable, zeros for new company, tenant isolation, type/build checks
- [ ] Settlement correction (owner-approved Nov 26): itemized exact-decimal model, status workflow, payments, audit, reporting/exports, tests; isolated DB first; no historical changes; blocked on credit-budget approval (>20 credits)
- [ ] Read-only historical settlement discrepancy inventory + reconciliation proposal (separate approval)
