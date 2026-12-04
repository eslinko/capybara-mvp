# STORY-SCR-CAPY-INV-07 — API/test family cast completion (G-POC-05)

## Meta
- **Key:** `STORY-SCR-CAPY-INV-07-api-test-family-cast-completion`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (pkg-000094 · P3 2026-11-26T10:55:24Z)
- **Parent REQ:** [`../../../../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../../../../requirements/11-sign-poc-debug-and-family-api-path.md) · soft [`../../../../../requirements/05-family-membership-parent-adds-child.md`](../../../../../requirements/05-family-membership-parent-adds-child.md)
- **Arch:** [`../../../../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md`](../../../../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md) §3 · invite [`../../../../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md`](../../../../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md) · bind [`../../../../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md`](../../../../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md)
- **Gap:** G-POC-05
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Steps 2–4
- **Depends:** WPROOF-09 (familyId+Bearer path) · INV-04/05 Done · soft INV-06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md`
- **Package:** `pkg-000094-20261126-capy-inv-07-api-test-family-cast-completion`
- **Scaffolded:** `2026-11-26T10:51:18Z`
- **P3 closed:** `2026-11-26T10:55:24Z`
- **OPEN:** 0
- **Lock:** Present INV-04/05 only · Bearer/`familyId` from POC capture or fixtures · no new invite routes · harness ≠ invent live MetaMask / family onboarding Done · G8 Residual honesty

## Scope
- **API and/or automated test path** to finish family cast after bootstrap: invite Tristan/Bastian (`child`) and Miguel (`parent`) via Present `POST /auth/invite`, then invitee verify-accept (INV-05) — using Bearer/`familyId` from WPROOF-08/09 capture (or test doubles).
- Operator checklist / harness so cast completion does not depend on DevTools for founder proof.

## Out of scope
- New invite product routes · Sign page redesign (WPROOF-08/09) · Connector · membership durability · live MetaMask invent Pass from unit alone

## Verified current state (post-P3)
- Checklist [`FAMILY-CAST-API-TEST-CHECKLIST.md`](../../../../../manuals/FAMILY-CAST-API-TEST-CHECKLIST.md) — curl shapes · WPROOF capture wire · honesty
- Harness `tests/unit/inv07-family-cast-completion.test.js` — cast invite+accept via Present INV-04/05
- `npm test` **551** · live Pass / family onboarding Done **not** invented

## Acceptance Criteria
- [x] AC-P07: Documented API sequence and/or host harness completes invite+accept for cast roles after bootstrap
- [x] Uses Present INV-04/05 contracts (no parallel invite invent)
- [x] Consumes Bearer/`familyId` from POC capture or test fixtures
- [x] Honesty: unit/harness ≠ invent live MetaMask / family onboarding Done

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-operator-api-checklist | 🟢 Done |
| t02 | task-scr-capybara-t02-harness-invite-child-coparent | 🟢 Done |
| t03 | task-scr-capybara-t03-harness-verify-accept-invitee | 🟢 Done |
| t04 | task-scr-capybara-t04-wire-wproof-capture-artifacts | 🟢 Done |
| t05 | task-scr-capybara-t05-honesty-manual-scenario | 🟢 Done |

## Validation Gate
- [x] Operator or CI can finish cast invites via API/harness after bootstrap without DevTools for founder proof · t01–t05 Present
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md`](./story-acceptance-gate-STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md) **PASS** · Date 2026-11-26T10:55:24Z · npm **551**

## Handoff
Closes REQ-11 G-POC-05 · feeds live family scenario. Await OP **P4**. Live Pass not claimed.
