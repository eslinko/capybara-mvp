# STORY-SCR-CAPY-INV-02 — Bind invitee via dual-auth → membership

## Meta
- **Key:** `STORY-SCR-CAPY-INV-02-bind-invitee`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🔵 tip Active (pkg-000059-20261120-capy-inv-02-bind-invitee)
- **Parent REQ:** [`../../../../../requirements/05-family-membership-parent-adds-child.md`](../../../../../requirements/05-family-membership-parent-adds-child.md) AC-M03 · AC-M06
- **Architecture:** [`../../../../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md`](../../../../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md)
- **Depends:** INV-01
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-02-bind-invitee.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-02-bind-invitee.md`
- **Package:** `pkg-000059-20261120-capy-inv-02-bind-invitee`
- **Scaffolded:** `2026-11-20T11:40:07Z`

CommonJS. Host-agnostic modules + unit tests. Reuse AUTH — no fork SIWE/bearer/Supabase Auth. No opaque invite token.

## Scope
- Invitee completes AUTH on address matching Invite.`to`.
- **Lookup Invite by `to`** (+ `familyId` when disambiguating). No opaque invite token.
- After valid bind: create **active Membership** with `role` from Invite (frozen); set `userId`; mark Invite accepted/consumed (logical — no invent DDL).
- Role from Invite/Membership, not client claim (AC-M03, AC-M07).
- Reuse AUTH modules — do not fork SIWE/bearer/Supabase Auth.
- Before accept: no family capabilities for invitee (AC-M06).

## Out of scope
- createInvite (INV-01); live MetaMask-only Done; catalog expand

## Verified current state (as-of-scaffold)
- AUTH bind Present: `packages/core/src/auth/`
- Invite store Present (INV-01): `packages/core/src/invite/`
- Invite→Membership path: **Present** — findOpenInviteByTo + bindInviteeAndAccept

## Acceptance Criteria
- [x] Unit: dual-auth on Invite.`to` → Membership with Invite.role (AC-M03)
- [x] Unit: before accept, invitee cannot pass family capability path (AC-M06)
- [x] Unit: lookup finds Invite by `to` address
- [x] Unit: after accept, ActorContext `userId` when Present; role from membership

## Точки в коде
- AUTH: `issueChallenge`, `verifyAddressProof`, `bindAddressToAuthUser`, DualAuthGate — `packages/core/src/auth/`
- INV-01 Invite store — `packages/core/src/invite/`
- `MembershipStore.addMembership` for active member after accept
- `buildActorContext` — `packages/core/src/membership/actorContext.js`

## Dependencies
INV-01 Done.

## Technical subtasks

| ID | Folder | Кратко |
|----|--------|--------|
| t01 | task-scr-capybara-t01-find-open-invite-by-to | findOpenInviteByTo |
| t02 | task-scr-capybara-t02-bind-hook-after-auth-proof | Bind hook after AUTH |
| t03 | task-scr-capybara-t03-accept-invite-membership | Accept → Membership |
| t04 | task-scr-capybara-t04-pre-accept-deny-family-caps | Pre-accept deny caps |
| t05 | task-scr-capybara-t05-actor-context-after-accept | ActorContext after accept |
| t06 | task-scr-capybara-t06-unit-fixtures-bind-invitee | Unit fixtures |

## Validation Gate
- [x] `cd capybara && npm test` → **388 passing**
