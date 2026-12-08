# STORY-SCR-CAPY-EDGE-08 — Membership + invite survive host redeploy (G8)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · pkg-000090 · queue [`../../../../residual-live-pass-queue.md`](../../../../residual-live-pass-queue.md) #3 Soft≠Live
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) · soft Phase 3 journals ROADMAP · soft [`../../../../../requirements/05-family-membership-parent-adds-child.md`](../../../../../requirements/05-family-membership-parent-adds-child.md)
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G8**
- **Scenario:** multi-step family onboarding must not wipe mid-run on Railway redeploy
- **Depends:** INV-04/05 soft · EDGE identity runtime Present
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md`
- **Package:** `pkg-000090-20261125-capy-edge-08-membership-invite-survive-redeploy`
- **Scaffolded:** `2026-11-25T15:42:26Z`
- **P3 closed:** `2026-11-25T15:45:13Z`
- **OPEN:** 0 TASKED · durability Present = Residual continued
- **Lock:** no invent schema/DDL · sessions/SignToken TTL allowed · npm/docs alone ≠ durability Done

## Scope
- Family membership and open/accepted invites used by the host identity edge must **survive process restart / Railway redeploy** for multi-step operator onboarding.
- Sessions/sign-tokens may remain TTL/ephemeral if documented; membership+invite durability is the AC focus.
- Honesty: until Present, label Residual and warn scenario operators (no invent Pass).

## Out of scope
- Full journals DDL product (Phase 3 body) · MCP · invent schema in this story text · implement choice of store

## Verified current state Soft≠Live
- Host compose Soft≠Live: when Supabase service client Present Soft≠Live → `PostgresMembershipStore` + `PostgresInviteStore` ([`../../../../../../host/authHttp.js`](../../../../../../host/authHttp.js) L473–474 Soft≠Live) Soft≠Live · FailClosed when client Absent Soft≠Live
- Soft adapters Present Soft≠Live (PGDUR-02 Soft≠Live) Soft≠Live · EDGE-13 Done Soft≠Live
- **Live redeploy Pass Soft≠Live:** Absent Soft≠Live — AC-G8-01/02 Soft≠Live · residual `MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md` Soft≠Live
- ≠ invent Live Pass Soft≠Live · ≠ claim durability Absent Soft≠Live (adapters Present Soft≠Live)
- Residual manuals Present Soft≠Live · post-redeploy criterion documented Soft≠Live · not exercised Soft≠Live

## Acceptance Criteria
- [ ] AC-G8-01: After host redeploy, previously created family memberships remain resolvable for DualAuth/RoleGate — **Live Pass Absent Soft≠Live** (process-ready Soft≠Live)
- [ ] AC-G8-02: Open invites remain accept-able after redeploy until accepted/expired per product rules — **Live Pass Absent Soft≠Live**
- [x] AC-G8-03: Residual-label + forbid invent live multi-step Pass Soft≠Live — **PASS Soft≠Live**
- [x] AC-G8-04: npm test / docs alone ≠ Live durability Pass Soft≠Live

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-durability-requirement | 🟢 Done |
| t02 | task-scr-capybara-t02-session-sign-token-residual | 🟢 Done |
| t03 | task-scr-capybara-t03-residual-until-present | 🟢 Done |
| t04 | task-scr-capybara-t04-post-redeploy-verify-criterion | 🟢 Done |

## Validation Gate
- [x] G8 closed with **explicit continued Residual** · t01–t04 Present · no invent DDL Done
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md) **PASS** · Date 2026-11-25T15:45:13Z · npm test **531**

## Handoff
Phase 3 / future store wave may close AC-G8-01/02 Present. Docs/unit alone ≠ invent durability Done / multi-step live Pass across redeploy.
