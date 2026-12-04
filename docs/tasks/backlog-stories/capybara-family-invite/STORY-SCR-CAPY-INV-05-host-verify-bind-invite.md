# STORY-SCR-CAPY-INV-05 — Host Sign/verify accepts invite → membership+role (G4)

## Meta
- **Key:** `STORY-SCR-CAPY-INV-05-host-verify-bind-invite`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (P3 2026-11-25T15:32:18Z) → [pipeline](../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-05-host-verify-bind-invite/) · pkg-000088 · gate PASS · npm 524
- **Parent REQ:** [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) AC-M03/M06 · soft [`04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) · soft [`10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md)
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G4**
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 3–4
- **Depends:** INV-04 · INV-02 core bind Present · soft WPROOF-07 (manual address UX)
- **Drafted:** `2026-11-25T13:44:45Z`

## Scope (requirements only)
- After valid address proof on host (Sign → verify path), if an **open Invite** exists for that address, the host must accept invite: Auth user create/link + active Membership with **Invite.role** + mark Invite accepted (AC-M03).
- Until accept: invitee must not receive family capabilities (AC-M06).
- Role always from Invite — never from client-claimed role.
- Proof address must match Invite.`to`.

## Out of scope
- createInvite HTTP (INV-04) · opaque token · role change · invent alternate IdP · implement detail

## Verified current state
- Core `bindInviteeAndAccept` Present; host `POST /auth/verify` = Auth+session only — **no** invite accept (G4).

## Acceptance Criteria
- [ ] AC-G4-01: Open invite + valid Sign/verify for `to` → Membership with Invite.role + Auth `userId` + Invite accepted
- [ ] AC-G4-02: No open invite → verify remains Auth-only (no silent membership invent)
- [ ] AC-G4-03: Proof/`to` mismatch → deny accept
- [ ] AC-G4-04: Pre-accept: no family capability grant from open Invite alone (AC-M06)
- [ ] AC-G4-05: Client-claimed role ignored

## Technical solution

After host address proof (`POST /auth/verify` / Sign path): if open Invite for proof address → wire core `bindInviteeAndAccept` (Auth bind reuse; role from Invite; client role ignored). No open invite → Auth-only session (Present behavior). Cite: [`../../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md`](../../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md) · arch-08 `/auth/verify` surface.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Resolve open Invite by `to` | After valid proof: lookup open Invite for proof address (+ family when needed). **As-is:** `findOpenInviteByTo` · **Arch:** [`02-bind-invitee-via-dual-auth.md`](../../../architecture/05-family-membership-parent-adds-child/02-bind-invitee-via-dual-auth.md) |
| t02 | Wire bindInviteeAndAccept | Accept → Membership + Invite.role + Auth `userId` + Invite accepted (AC-M03). Reuse AUTH bind; no fork |
| t03 | No-invite Auth-only path | Absent open invite → verify stays Auth+session only (no silent membership) |
| t04 | AC-M06 pre-accept | Open Invite alone never grants family capabilities. **As-is:** `assertInviteeNoFamilyCaps` |
| t05 | Unit/host harness | AC-M03/M06: accept happy path; mismatch deny; no-invite Auth-only; client-claimed role ignored |

## Validation Gate
- [ ] G4 closed when scenario kids/Miguel Sign yields role from invite · npm test alone ≠ Done · t01–t05 Present

## Handoff
Together with WPROOF-07 enables browser invitee onboarding.
