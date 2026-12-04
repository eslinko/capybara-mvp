# STORY-SCR-CAPY-EDGE-08 — Membership + invite survive host redeploy (G8)

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (pkg-000090 · P3 2026-11-25T15:45:13Z · **Residual continued**)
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

## Verified current state (post-P3)
- MembershipStore + InviteStore = **in-memory** (`host/authHttp.js`) — durability **Absent**
- Residual manuals Present: `MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md` · IDENTITY §4 · scenario Non-claims
- Post-redeploy verify criterion documented — not exercised · Phase 3 DDL **not** invented
- `tests/unit/edge08-membership-invite-redeploy-residual.test.js` · `npm test` **531**

## Acceptance Criteria
- [ ] AC-G8-01: After host redeploy, previously created family memberships remain resolvable for DualAuth/RoleGate — **Residual (Absent)**
- [ ] AC-G8-02: Open invites remain accept-able after redeploy until accepted/expired per product rules — **Residual (Absent)**
- [x] AC-G8-03: If durability Absent, scenario/manual must Residual-label and forbid invent live multi-step Pass
- [x] AC-G8-04: npm test / docs alone ≠ durability Done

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
