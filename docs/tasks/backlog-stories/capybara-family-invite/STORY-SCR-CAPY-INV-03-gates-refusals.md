# STORY-SCR-CAPY-INV-03 — Gates and refusals

## Meta
- **Key:** `STORY-SCR-CAPY-INV-03-gates-refusals`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (P3 2026-11-20T11:49:40Z)
- **Parent REQ:** [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) FR-M03 · AC-M01/M05/M06/M07
- **Architecture:** [`../../architecture/05-family-membership-parent-adds-child/03-gates-refusals-and-coexistence.md`](../../architecture/05-family-membership-parent-adds-child/03-gates-refusals-and-coexistence.md)
- **Depends:** INV-01
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T11:15:53Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-03-gates-refusals/`](../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-03-gates-refusals/) · APPLY `2026-11-20T11:46:54Z`

## Scope
- Fail-closed: non-parent createInvite; address↔role conflict with existing membership/invite rules; open Invite does not grant family caps; no role mutation on Invite or Membership.
- CLI residual note: invite product path = modules under test; do not claim CLI invite Done.
- Coexistence: legacy `addMembership` without Invite ≠ invite Done.

## Out of scope
- Soft-disable/hard delete; adding `family.invite_member` RoleGate id

## Verified current state
- Address role conflict on `addMembership`: Present (`EMEMBERSHIP_ADDRESS_ROLE_CONFLICT`)
- Invite refusal harness: **Absent**

## Acceptance Criteria
- [x] Unit: non-parent → deny createInvite (AC-M01)
- [x] Unit: address role conflict → deny (FR-M03)
- [x] Unit: open Invite → family capability deny for `to` (AC-M06)
- [x] Unit: cannot change Invite.role after create (AC-M07)
- [x] Unit/doc: post-bootstrap required for createInvite (AC-M05) aligned with INV-01

## Точки в коде
- Invite store (INV-01) → `packages/core/src/invite/`
- MembershipStore · DualAuthGate · RoleGate

## Dependencies
INV-01. Soft: INV-02 for pre-bind deny path.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Non-parent createInvite deny | Child / missing DualAuth → deny. AC-M01 · **Arch:** [`03-gates-refusals-and-coexistence.md`](../../../architecture/05-family-membership-parent-adds-child/03-gates-refusals-and-coexistence.md) |
| t02 | Conflict / duplicate open invite | Address role conflict; second open invite same `to`+family → deny |
| t03 | Open-invite capability deny helper | DualAuthGate/RoleGate path cannot treat `to` as member until accept. AC-M06 |
| t04 | Role mutation deny | No API to change Invite.role or membership role. AC-M07 |
| t05 | CLI residual JSDoc/note | Invite Done = modules under test; CLI not claim. Arch residual |
| t06 | Unit refusal matrix | Non-parent; conflict; open-invite no caps; role immutable; bootstrap gate (align INV-01) |

## Validation Gate
- [x] `cd capybara && npm test` → **396 passing**
