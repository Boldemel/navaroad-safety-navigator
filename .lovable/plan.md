# FleetOS launch readiness — current-state verification (read-only)

## Verified in production (shared live database)
- Billing lock, client company-INSERT closure, pre-checkout read-only gate: live in DB (migrations apply to the one shared backend).
- Companies: 2. `small_fleet` active with no Stripe subscription (internal/exception — owner must confirm). `owner_operator` test account in pre-checkout read-only state, no Stripe subscription.
- Settlements: 2 rows, 0 net mismatches (net = gross - deductions). Sync trigger `trg_sync_settlement_from_load` present on loads.
- IFTA sync triggers present: `trip_logs_sync_ifta`, `fuel_purchases_sync_after_change`. Prior duplicate fuel trigger concern: `fuel_touch` + `fuel_purchases_sync_after_change` both exist — needs confirmation they do different jobs (timestamp vs sync).
- Error logs: 0 in last 7 days (auth #418 not recurring).

## Verified in source only (NOT live)
- Published site is commit ce61981 (Oct 17). Unpublished since: AI chat paywall gate, server-side trial check (subscription.shared), pre-checkout banner/home real data, Lovable-reference removal, logo share image, security package update.
- Risk: live app server code still lets pre-checkout users call paid AI chat until publish.

## Remaining launch blockers (priority)
1. Publish current source (owner action) — closes AI spend gap and ships onboarding fixes.
2. Real-card Stripe checkout -> webhook -> trial on test account (owner action, cancel before day 8).
3. Confirm the active no-Stripe `small_fleet` company is an authorized internal account.
4. Settlement proposal and any historical corrections: separate approval (no changes made).
5. Non-blocking: navaroad.com Hostinger CTAs (separate site), annual prices absent (do not enable), security-definer linter warnings review.

## Minimal next steps after approval
- Post-publish smoke: signup -> pre-checkout banner -> checkout page shows $49/mo 7-day trial; /api/chat returns 402 for pre-checkout.
- No code, database, financial record or publish changes made in this check.
