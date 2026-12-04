# STORY-SCR-CAPY-INV-02 — Bind invitee via dual-auth → membership

## Meta
- **Key:** `STORY-SCR-CAPY-INV-02-bind-invitee`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (P3 2026-11-20T11:43:26Z)
- **Parent REQ:** [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) AC-M03 · AC-M06
- **Architecture:** [`../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md`](../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md)
- **Depends:** INV-01
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T11:15:53Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-02-bind-invitee/`](../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-02-bind-invitee/) · APPLY `2026-11-20T11:40:07Z`

## Scope
- Invitee completes AUTH on address matching Invite.`to`.
- **Lookup Invite by `to`** (+ `familyId` when disambiguating). No opaque invite token.
- After valid bind: create **active Membership** with `role` from Invite (frozen); set `userId`; mark Invite accepted/consumed (logical — no invent DDL).
- Role from Invite/Membership, not client claim (AC-M03, AC-M07).
- Reuse AUTH modules — do not fork SIWE/bearer/Supabase Auth.
- Before accept: no family capabilities for invitee (AC-M06).

## Out of scope
- createInvite (INV-01); live MetaMask-only Done; catalog expand

## Verified current state
- AUTH bind Present: [`packages/core/src/auth/`](../../../../packages/core/src/auth/)
- Invite→Membership path: **Absent**

## Acceptance Criteria
- [x] Unit: dual-auth on Invite.`to` → Membership with Invite.role (AC-M03)
- [x] Unit: before accept, invitee cannot pass family capability path (AC-M06)
- [x] Unit: lookup finds Invite by `to` address
- [x] Unit: after accept, ActorContext `userId` when Present; role from membership

## Точки в коде
- AUTH: `issueChallenge`, `verifyAddressProof`, `bindAddressToAuthUser`, DualAuthGate — [`packages/core/src/auth/`](../../../../packages/core/src/auth/)
- INV-01 Invite store → target `packages/core/src/invite/`
- `MembershipStore.addMembership` for active member after accept
- `buildActorContext` — [`actorContext.js`](../../../../packages/core/src/membership/actorContext.js)

## Dependencies
INV-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | `findOpenInviteByTo(address, familyId?)` | Lookup by `to`; no opaque token. Operator lock |
| t02 | Bind hook after AUTH proof | Reuse `verifyAddressProof` / `bindAddressToAuthUser` / bearer — proof address must equal Invite.`to`. **Arch:** [`02-bind-invitee-via-dual-auth.md`](../../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md) |
| t03 | Accept invite → Membership | `addMembership` with Invite.role + `userId`; mark Invite accepted/consumed. AC-M03 |
| t04 | Pre-accept deny path | Open Invite alone ≠ Membership; no family caps for `to` until accept. AC-M06 |
| t05 | ActorContext after accept | `buildActorContext` with userId; role from membership. ROLE seam |
| t06 | Unit | Lookup by `to`; bind→membership role; pre-accept cap deny; wrong address no match |

## Validation Gate
- [x] `cd capybara && npm test` → **388 passing**
