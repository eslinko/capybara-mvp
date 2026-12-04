# STORY-SCR-CAPY-INV-05 — Host Sign/verify accepts invite → membership+role (G4)

## Meta
- **Key:** `STORY-SCR-CAPY-INV-05-host-verify-bind-invite`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (pkg-000088-20261125-capy-inv-05-host-verify-bind-invite · P3 2026-11-25T15:32:18Z)
- **Parent REQ:** [`../../../../../requirements/05-family-membership-parent-adds-child.md`](../../../../../requirements/05-family-membership-parent-adds-child.md) AC-M03/M06 · soft [`../../../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../../../requirements/04-dual-auth-wallet-supabase-user.md) · soft [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md)
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G4**
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 3–4
- **Depends:** INV-04 · INV-02 core bind Present · soft WPROOF-07 (manual address UX)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md`
- **Package:** `pkg-000088-20261125-capy-inv-05-host-verify-bind-invite`
- **Scaffolded:** `2026-11-25T15:28:35Z`
- **P3 closed:** `2026-11-25T15:32:18Z`
- **OPEN:** 0
- **Lock:** wire core `bindInviteeAndAccept` after valid proof · role from Invite only · no open invite → Auth-only · proof/`to` mismatch deny · AC-M06 pre-accept · no opaque token · no invent alternate IdP

## Scope
- After valid address proof on host (Sign → verify path), if an **open Invite** exists for that address, the host must accept invite: Auth user create/link + active Membership with **Invite.role** + mark Invite accepted (AC-M03).
- Until accept: invitee must not receive family capabilities (AC-M06).
- Role always from Invite — never from client-claimed role.
- Proof address must match Invite.`to`.

## Out of scope
- createInvite HTTP (INV-04) · opaque token · role change · invent alternate IdP · implement detail

## Verified current state (post-P3)
- `POST /auth/verify` → `findOpenInviteByTo` → `bindInviteeAndAccept` when open Invite — `host/authHttp.js`
- No open invite → Auth+session only (`inviteAccepted: false`)
- Proof/`to` mismatch via `inviteId` → 403 `EINVITE_PROOF_MISMATCH`
- Pre-accept: `assertInviteeNoFamilyCaps` before accept
- Client-claimed `role` ignored — membership role from Invite
- `tests/unit/host-verify-bind-invite.test.js` · `npm test` **524**
- Live MetaMask / family onboarding Done **not** claimed

## Acceptance Criteria
- [x] AC-G4-01: Open invite + valid Sign/verify for `to` → Membership with Invite.role + Auth `userId` + Invite accepted
- [x] AC-G4-02: No open invite → verify remains Auth-only (no silent membership invent)
- [x] AC-G4-03: Proof/`to` mismatch → deny accept
- [x] AC-G4-04: Pre-accept: no family capability grant from open Invite alone (AC-M06)
- [x] AC-G4-05: Client-claimed role ignored

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-resolve-open-invite-by-to | 🟢 Done |
| t02 | task-scr-capybara-t02-wire-bind-invitee-and-accept | 🟢 Done |
| t03 | task-scr-capybara-t03-no-invite-auth-only-path | 🟢 Done |
| t04 | task-scr-capybara-t04-ac-m06-pre-accept | 🟢 Done |
| t05 | task-scr-capybara-t05-unit-host-harness | 🟢 Done |

## Validation Gate
- [x] G4 closed when scenario kids/Miguel Sign yields role from invite · npm test alone ≠ Done · t01–t05 Present
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md`](./story-acceptance-gate-STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md) **PASS** · Date 2026-11-25T15:32:18Z · npm test **524**

## Handoff
Together with WPROOF-07 enables browser invitee onboarding. Docs/unit alone ≠ invent family onboarding Done / live Pass. INV-06 Miguel env residual.
