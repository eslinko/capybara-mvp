# STORY-SCR-CAPY-INV-07 — API/test family cast completion (G-POC-05)

## Meta
- **Key:** `STORY-SCR-CAPY-INV-07-api-test-family-cast-completion`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done → [pipeline](../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-07-api-test-family-cast-completion/) · pkg-000094 · P3 2026-11-26T10:55:24Z · gate PASS · OPEN=0 · npm test 551 · await OP P4
- **Parent REQ:** [`../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../requirements/11-sign-poc-debug-and-family-api-path.md) · soft [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md)
- **Arch:** [`../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md`](../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md) §3 · invite [`../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md`](../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md) · bind [`../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md`](../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md)
- **Gap:** G-POC-05
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Steps 2–4
- **Depends:** WPROOF-09 (familyId+Bearer path) · INV-04/05 Done · soft INV-06
- **Drafted:** `2026-11-26T10:25:00Z`

## Scope
- **API and/or automated test path** to finish family cast after bootstrap: invite Tristan/Bastian (`child`) and Miguel (`parent`) via Present `POST /auth/invite`, then invitee verify-accept (INV-05) — using Bearer/`familyId` from WPROOF-08/09 capture (or test doubles).
- Operator checklist / harness so cast completion does not depend on DevTools for founder proof.

## Out of scope
- New invite product routes · Sign page redesign (WPROOF-08/09) · Connector · membership durability · live MetaMask invent Pass from unit alone

## Verified current state
- Checklist + harness **Present** (INV-07 P3) · INV-04/05 reused · WPROOF-08/09 capture wired · `npm test` 551 · live Pass not invented.

## Acceptance Criteria
- [x] AC-P07: Documented API sequence and/or host harness completes invite+accept for cast roles after bootstrap
- [x] Uses Present INV-04/05 contracts (no parallel invite invent)
- [x] Consumes Bearer/`familyId` from POC capture or test fixtures
- [x] Honesty: unit/harness ≠ invent live MetaMask / family onboarding Done

## Technical solution

Package an operator-facing API checklist and/or mocha host harness that, given bootstrapped `familyId` + parent Bearer, calls `POST /auth/invite` for known cast addresses and exercises verify-accept paths (fixtures or documented human Sign for invitees). Reuse core invite + host HTTP; no new family product surface. Cite: arch-10/04 §3 · arch-05 invite/bind · INV-04/05 Done.

## Technical subtasks

| ID | Outcome | Arch / as-is cite |
|----|---------|-------------------|
| t01 | Operator API checklist: bootstrap → invite kids → invite Miguel (curl shapes, no secrets in git) | scenario Steps 2–4 · IDENTITY/invite HTTP · G-POC-05 |
| t02 | Host/unit harness: createInvite for child/co-parent with Bearer parent after bootstrap fixture | INV-04 Present · arch-05/01 |
| t03 | Harness or documented path: verify-accept invitee → membership role from Invite | INV-05 Present · arch-05/02 |
| t04 | Wire checklist to WPROOF-08/09 artifacts (`familyId`, Bearer from copy buttons) | REQ-11 AC-P07 · soft WPROOF-09 |
| t05 | Honesty note in manual/scenario: harness ≠ live MetaMask Pass · G8 Residual mid-redeploy | AC-I06-class · EDGE-08 Residual |

## Validation Gate
- [x] Operator or CI can finish cast invites via API/harness after bootstrap without DevTools for founder proof · t01–t05 Present · gate PASS 2026-11-26T10:55:24Z

## Handoff
Closes REQ-11 G-POC-05 · await OP P4. Live Pass not claimed.
