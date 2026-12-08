# STORY-SCR-CAPY-EDGE-08 — Membership + invite survive host redeploy (G8)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live → [pipeline](../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy/) · pkg-000090
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) · soft Phase 3 journals ROADMAP · soft [`05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md)
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G8**
- **Scenario:** multi-step family onboarding must not wipe mid-run on Railway redeploy
- **Depends:** INV-04/05 soft · EDGE identity runtime Present · soft PGDUR-02/05 Soft≠Live
- **Related:** [`STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md`](STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md) Done Soft≠Live · [`../capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`](../capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md) Done Soft≠Live · tip no flip Soft≠Live
- **Drafted:** `2026-11-25T13:44:45Z`

## Scope (requirements only)
- Family membership and open/accepted invites used by the host identity edge must **survive process restart / Railway redeploy** for multi-step operator onboarding.
- Sessions/sign-tokens may remain TTL/ephemeral if documented; membership+invite durability is the AC focus.
- Honesty: until Present, label Residual and warn scenario operators (no invent Pass).

## Out of scope
- Full journals DDL product (Phase 3 body) · MCP · invent schema in this story text · implement choice of store

## Verified current state Soft≠Live
- Host compose Soft≠Live: when Supabase service client Present Soft≠Live → `PostgresMembershipStore` + `PostgresInviteStore` ([`../../../../host/authHttp.js`](../../../../host/authHttp.js) L473–474 Soft≠Live) Soft≠Live · FailClosed when client Absent Soft≠Live
- Soft adapters Present Soft≠Live (PGDUR-02 Soft≠Live) Soft≠Live · EDGE-13 Done Soft≠Live (RAM honesty Soft≠Live)
- **Live redeploy Pass Soft≠Live:** Absent Soft≠Live — AC-G8-01/02 Soft≠Live · residual [`../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`](../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md) Soft≠Live
- ≠ invent Live Pass Soft≠Live · ≠ claim durability Absent Soft≠Live (adapters Present Soft≠Live)

## Process readiness Soft≠Live
- Residual Present Soft≠Live · Pass Absent Soft≠Live
- SSOT queue: [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) #3 Soft≠Live (after PGDUR-05 Soft≠Live)
- Next OP Soft≠Live: run PGDUR-05 Live redeploy checklist Soft≠Live → update EDGE-08 disposition Soft≠Live · ≠ invent Pass Soft≠Live

## Acceptance Criteria
- [ ] AC-G8-01: After host redeploy, previously created family memberships remain resolvable for DualAuth/RoleGate — **Live Pass Absent Soft≠Live** (process-ready Soft≠Live)
- [ ] AC-G8-02: Open invites remain accept-able after redeploy until accepted/expired per product rules — **Live Pass Absent Soft≠Live**
- [x] AC-G8-03: Residual-label + forbid invent live multi-step Pass Soft≠Live — **PASS Soft≠Live**
- [x] AC-G8-04: npm test / docs alone ≠ Live durability Pass Soft≠Live

## Technical solution

Soft durability Soft≠Live: Postgres membership/invite when service-role client Present Soft≠Live (`authHttp.js` Soft≠Live). Sessions/sign-tokens may stay TTL Soft≠Live. Remaining gap Soft≠Live = **operator Live redeploy Pass Soft≠Live** (PGDUR-05 Soft≠Live), not missing adapters Soft≠Live. Cite: [`../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md`](../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) Soft≠Live · soft PGDUR Soft≠Live.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Durability requirement | Membership + invite used by host survive redeploy. **Arch:** [`03-env-verify-coexistence-residual.md`](../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) |
| t02 | Session/sign-token residual | Bearer / SignToken may remain TTL/ephemeral if documented honesty |
| t03 | Residual until Present Soft≠Live | Scenario/manual warn mid-run redeploy Soft≠Live; no invent multi-step Pass Soft≠Live (Live Pass Absent Soft≠Live) |
| t04 | Post-redeploy verify criterion | After redeploy: DualAuth resolves prior membership (and open invite still accept-able). **As-is gate:** DualAuthGate + MembershipStore |

## Validation Gate
- [x] G8 closed with **explicit continued Residual** · t01–t04 Present · P3 gate PASS 2026-11-25T15:45:13Z

## Handoff
Unblocks reliable live family scenario across deploys; Phase 3 may consume same durability need.
