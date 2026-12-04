# STORY-SCR-CAPY-INV-01 — Invite entity + createInvite

## Meta
- **Key:** `STORY-SCR-CAPY-INV-01-create-invite`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (P3 2026-11-20T11:36:57Z)
- **Parent REQ:** [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) §2–3 FR-M01/M02
- **Architecture:** [`../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md`](../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md) · overview (operator lock: Invite entity)
- **Depends:** — (soft: ROLE + AUTH Done)
- **Blocks:** INV-02, INV-03
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T11:15:53Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-01-create-invite/`](../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-01-create-invite/) · APPLY `2026-11-20T11:29:48Z`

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

## Verified current state
- Invite entity / createInvite: **Absent** (REQ §0)
- `addMembership` active-only: [`MembershipStore.js:147-188`](../../../../packages/core/src/membership/MembershipStore.js)
- Parent capability Present: `family.members_settings` [`capabilities.js`](../../../../packages/core/src/roleGate/capabilities.js)
- AUTH/bootstrap Present: [`packages/core/src/auth/`](../../../../packages/core/src/auth/)

## Acceptance Criteria
- [x] Unit: parent createInvite → Invite with `from`,`to`,`role`,`familyId` (AC-M01/M02)
- [x] Unit: `to` address required; empty → reject (AC-M02)
- [x] Unit: co-parent invite `role=parent` same path (AC-M04)
- [x] Unit: non-bootstrapped family → deny (AC-M05)
- [x] Unit: Invite `role` immutable after create (AC-M07)
- [x] Unit: create gated by DualAuth + `family.members_settings` for parent

## Точки в коде
- [`MembershipStore.js`](../../../../packages/core/src/membership/MembershipStore.js) · bootstrapped helpers
- [`normalize.js`](../../../../packages/core/src/membership/normalize.js) (`normalizeAddress`)
- [`roleGate/capabilities.js`](../../../../packages/core/src/roleGate/capabilities.js) (`family.members_settings`)
- [`auth/`](../../../../packages/core/src/auth/) DualAuthGate
- Target (logical): `packages/core/src/invite/` — InviteStore + createInvite (filenames TBD P1.3; name ≠ create)

## Dependencies
Soft: ROLE-01…02, AUTH-03…04 Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | In-memory InviteStore | Rows: `from`, `to`, `role`, `familyId`; optional displayName / fromMembershipId; open vs accepted. **Arch:** [`01-invite-and-pending-membership.md`](../../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md) + operator Invite lock |
| t02 | Normalize `from`/`to` addresses | Reuse membership `normalizeAddress`. **As-is:** [`normalize.js`](../../../../packages/core/src/membership/normalize.js) |
| t03 | `createInvite` core | Require `to`, `role`∈{child,parent}, `familyId`; freeze role; no mutation API. AC-M02/M04/M07 |
| t04 | Preconditions wire | Caller DualAuth + RoleGate `family.members_settings`; family `isBootstrapped`. **As-is:** AUTH DualAuthGate; [`capabilities.js`](../../../../packages/core/src/roleGate/capabilities.js); MembershipStore bootstrapped |
| t05 | Address↔role conflict check | Deny if `to` already bound to conflicting role/membership/open invite. FR-M03 / ROLE invariant |
| t06 | Unit fixtures | Parent create; co-parent role=parent; empty `to`; non-bootstrapped deny; role immutable. **Arch:** [`00-overview.md`](../../../architecture/05-family-membership-parent-adds-child/00-overview.md) verify |

## Validation Gate
- [x] `cd capybara && npm test` → **381 passing**
