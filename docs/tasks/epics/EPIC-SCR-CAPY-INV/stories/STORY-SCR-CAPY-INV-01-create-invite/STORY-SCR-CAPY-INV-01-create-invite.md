# STORY-SCR-CAPY-INV-01 — Invite entity + createInvite

## Meta
- **Key:** `STORY-SCR-CAPY-INV-01-create-invite`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🔵 tip Active (pkg-000058-20261120-capy-inv-01-create-invite)
- **Parent REQ:** [`../../../../../requirements/05-family-membership-parent-adds-child.md`](../../../../../requirements/05-family-membership-parent-adds-child.md) §2–3 FR-M01/M02
- **Architecture:** [`../../../../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md`](../../../../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md) · overview (operator lock: Invite entity)
- **Depends:** — (soft: ROLE + AUTH Done)
- **Blocks:** INV-02, INV-03
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-01-create-invite.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-01-create-invite.md`
- **Package:** `pkg-000058-20261120-capy-inv-01-create-invite`
- **Scaffolded:** `2026-11-20T11:29:48Z`

CommonJS. Host-agnostic modules + unit tests. No invent invite-token DDL / new RoleGate id / bind (INV-02) / full refusals (INV-03).

## Scope
- Host-agnostic **modules + unit tests**.
- First-class **Invite** store/entity (logical fields, no invent DDL):
  - `from` — inviter address (parent); optional link to parent `membershipId` when Present
  - `to` — invitee wallet address (address-first)
  - `role` — `child` \| `parent`, **frozen** at create (AC-M07)
  - `familyId` — target family
  - optional display name
- `createInvite(...)`: DualAuth parent + RoleGate capability **`family.members_settings`** (closest Present; do **not** add `family.invite_member` in this story).
- Family must be bootstrapped (`isBootstrapped` / `markBootstrapped` Present) (AC-M05).
- Co-parent: same path with `role=parent` (AC-M04).
- Until bind (INV-02): invitee has **no** Membership family capabilities (AC-M06 prep).

## Out of scope
- Bind / activate membership (INV-02)
- Full refusal harness detail (INV-03)
- Soft-disable; AUTH crypto; invent opaque invite token; new RoleGate id

## Verified current state (as-of-P3)
- Invite entity / createInvite: **Present** — `packages/core/src/invite/`
- `addMembership` active-only: `packages/core/src/membership/MembershipStore.js`
- Parent capability Present: `family.members_settings` `packages/core/src/roleGate/capabilities.js`
- AUTH/bootstrap Present: `packages/core/src/auth/`

## Acceptance Criteria
- [x] Unit: parent createInvite → Invite with `from`,`to`,`role`,`familyId` (AC-M01/M02)
- [x] Unit: `to` address required; empty → reject (AC-M02)
- [x] Unit: co-parent invite `role=parent` same path (AC-M04)
- [x] Unit: non-bootstrapped family → deny (AC-M05)
- [x] Unit: Invite `role` immutable after create (AC-M07)
- [x] Unit: create gated by DualAuth + `family.members_settings` for parent

## Точки в коде
- `packages/core/src/membership/MembershipStore.js` · bootstrapped helpers
- `packages/core/src/membership/normalize.js` (`normalizeAddress`)
- `packages/core/src/roleGate/capabilities.js` (`family.members_settings`)
- `packages/core/src/auth/` DualAuthGate
- Target (logical): `packages/core/src/invite/` — InviteStore + createInvite

## Dependencies
Soft: ROLE-01…02, AUTH-03…04 Done.

## Technical subtasks

| ID | Folder | Кратко |
|----|--------|--------|
| t01 | task-scr-capybara-t01-invite-store-inmemory | In-memory InviteStore |
| t02 | task-scr-capybara-t02-normalize-from-to-addresses | Normalize from/to |
| t03 | task-scr-capybara-t03-create-invite-core | createInvite core |
| t04 | task-scr-capybara-t04-preconditions-dualauth-bootstrapped | DualAuth + bootstrapped |
| t05 | task-scr-capybara-t05-address-role-conflict-check | Address↔role conflict |
| t06 | task-scr-capybara-t06-unit-fixtures-create-invite | Unit fixtures |

## Validation Gate
- [x] `cd capybara && npm test` → **381 passing**
