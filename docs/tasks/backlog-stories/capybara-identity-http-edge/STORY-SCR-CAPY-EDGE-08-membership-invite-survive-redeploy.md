# STORY-SCR-CAPY-EDGE-08 — Membership + invite survive host redeploy (G8)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-25T15:45:13Z · Residual continued) → [pipeline](../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy/) · pkg-000090 · gate PASS · npm 531
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) · soft Phase 3 journals ROADMAP · soft [`05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md)
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G8**
- **Scenario:** multi-step family onboarding must not wipe mid-run on Railway redeploy
- **Depends:** INV-04/05 soft · EDGE identity runtime Present
- **Related:** [`STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md`](STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md) · [`../capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`](../capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md) Todo Soft≠Live — tip no flip this Done Residual key
- **Drafted:** `2026-11-25T13:44:45Z`

## Scope (requirements only)
- Family membership and open/accepted invites used by the host identity edge must **survive process restart / Railway redeploy** for multi-step operator onboarding.
- Sessions/sign-tokens may remain TTL/ephemeral if documented; membership+invite durability is the AC focus.
- Honesty: until Present, label Residual and warn scenario operators (no invent Pass).

## Out of scope
- Full journals DDL product (Phase 3 body) · MCP · invent schema in this story text · implement choice of store

## Verified current state
- MembershipStore / InviteStore = in-memory (G8) · durability Absent · Residual continued (EDGE-08 P3) · no invent Phase 3 DDL Done.

## Acceptance Criteria
- [ ] AC-G8-01: After host redeploy, previously created family memberships remain resolvable for DualAuth/RoleGate — **Residual (Absent)**
- [ ] AC-G8-02: Open invites remain accept-able after redeploy until accepted/expired per product rules — **Residual (Absent)**
- [x] AC-G8-03: If durability Absent, scenario/manual must Residual-label and forbid invent live multi-step Pass
- [x] AC-G8-04: npm test / docs alone ≠ durability Done

## Technical solution

Identity edge today keeps Membership (and Invite when mounted) **in-process** — redeploy wipes family mid-scenario (arch-08 residual). Requirement: membership + invite durability across Railway restart; sessions/sign-tokens may stay TTL if labeled. **No invent schema** in this story — store choice = later focus/P1. Soft Phase 3 journals ROADMAP may consume same need. Cite: [`../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md`](../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Durability requirement | Membership + invite used by host survive redeploy. **Arch:** [`03-env-verify-coexistence-residual.md`](../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) |
| t02 | Session/sign-token residual | Bearer / SignToken may remain TTL/ephemeral if documented honesty |
| t03 | Residual until Present | Scenario/manual warn mid-run redeploy; no invent multi-step Pass while in-memory |
| t04 | Post-redeploy verify criterion | After redeploy: DualAuth resolves prior membership (and open invite still accept-able). **As-is gate:** DualAuthGate + MembershipStore |

## Validation Gate
- [x] G8 closed with **explicit continued Residual** · t01–t04 Present · P3 gate PASS 2026-11-25T15:45:13Z

## Handoff
Unblocks reliable live family scenario across deploys; Phase 3 may consume same durability need.
