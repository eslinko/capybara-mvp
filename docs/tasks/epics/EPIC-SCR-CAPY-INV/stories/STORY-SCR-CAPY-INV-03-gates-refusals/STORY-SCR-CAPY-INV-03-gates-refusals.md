# STORY-SCR-CAPY-INV-03 — Gates and refusals

## Meta
- **Key:** `STORY-SCR-CAPY-INV-03-gates-refusals`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🔵 tip Active (pkg-000060-20261120-capy-inv-03-gates-refusals)
- **Parent REQ:** [`../../../../../requirements/05-family-membership-parent-adds-child.md`](../../../../../requirements/05-family-membership-parent-adds-child.md) FR-M03 · AC-M01/M05/M06/M07
- **Architecture:** [`../../../../../architecture/05-family-membership-parent-adds-child/03-gates-refusals-and-coexistence.md`](../../../../../architecture/05-family-membership-parent-adds-child/03-gates-refusals-and-coexistence.md)
- **Depends:** INV-01
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-03-gates-refusals.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-03-gates-refusals.md`
- **Package:** `pkg-000060-20261120-capy-inv-03-gates-refusals`
- **Scaffolded:** `2026-11-20T11:46:54Z`

CommonJS. Host-agnostic modules + unit refusal harness. Soft INV-02 for pre-bind deny. Do not add `family.invite_member`.

## Scope
- Fail-closed: non-parent createInvite; address↔role conflict with existing membership/invite rules; open Invite does not grant family caps; no role mutation on Invite or Membership.
- CLI residual note: invite product path = modules under test; do not claim CLI invite Done.
- Coexistence: legacy `addMembership` without Invite ≠ invite Done.

## Out of scope
- Soft-disable/hard delete; adding `family.invite_member` RoleGate id

## Verified current state (as-of-scaffold)
- Address role conflict on `addMembership`: Present (`EMEMBERSHIP_ADDRESS_ROLE_CONFLICT`)
- Invite modules Present (INV-01/02): `packages/core/src/invite/`
- Invite refusal harness (dedicated matrix): **Present** — `tests/unit/invite-gates-refusals.test.js`

## Acceptance Criteria
- [x] Unit: non-parent → deny createInvite (AC-M01)
- [x] Unit: address role conflict → deny (FR-M03)
- [x] Unit: open Invite → family capability deny for `to` (AC-M06)
- [x] Unit: cannot change Invite.role after create (AC-M07)
- [x] Unit/doc: post-bootstrap required for createInvite (AC-M05) aligned with INV-01

## Точки в коде
- Invite store (INV-01/02) → `packages/core/src/invite/`
- MembershipStore · DualAuthGate · RoleGate

## Dependencies
INV-01. Soft: INV-02 for pre-bind deny path.

## Technical subtasks

| ID | Folder | Кратко |
|----|--------|--------|
| t01 | task-scr-capybara-t01-non-parent-create-invite-deny | Non-parent deny |
| t02 | task-scr-capybara-t02-conflict-duplicate-open-invite | Conflict / duplicate |
| t03 | task-scr-capybara-t03-open-invite-capability-deny | Open-invite cap deny |
| t04 | task-scr-capybara-t04-role-mutation-deny | Role mutation deny |
| t05 | task-scr-capybara-t05-cli-residual-jsdoc-note | CLI residual note |
| t06 | task-scr-capybara-t06-unit-refusal-matrix | Unit refusal matrix |

## Validation Gate
- [x] `cd capybara && npm test` → **396 passing**
