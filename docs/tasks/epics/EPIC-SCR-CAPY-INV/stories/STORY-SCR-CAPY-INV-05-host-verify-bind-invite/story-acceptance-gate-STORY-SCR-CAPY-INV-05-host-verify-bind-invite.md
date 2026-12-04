# Story acceptance gate — STORY-SCR-CAPY-INV-05-host-verify-bind-invite

- **Story:** Host Sign/verify accepts invite → membership+role (G4)
- **Package:** `pkg-000088-20261125-capy-inv-05-host-verify-bind-invite.yaml`
- **Result:** PASS
- **Date:** 2026-11-25T15:32:18Z

`POST /auth/verify` looks up open Invite by proof address (`findOpenInviteByTo`); when present wires core `bindInviteeAndAccept` (Auth bind + Membership with Invite.role + Invite accepted). No open invite → Auth-only (`inviteAccepted: false`). Proof/`to` mismatch → 403 `EINVITE_PROOF_MISMATCH`. Pre-accept `assertInviteeNoFamilyCaps`. Client-claimed role ignored. `npm test` **524** passing. Live MetaMask / family onboarding Done **not** claimed. OPEN=0.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G4-01: Open invite + valid Sign/verify for `to` → Membership with Invite.role + Auth `userId` + Invite accepted | PASS | host-verify-bind-invite.test.js · authHttp.js |
| AC-G4-02: No open invite → verify remains Auth-only (no silent membership invent) | PASS | Auth-only case · inviteAccepted false |
| AC-G4-03: Proof/`to` mismatch → deny accept | PASS | inviteId mismatch → 403 EINVITE_PROOF_MISMATCH |
| AC-G4-04: Pre-accept: no family capability grant from open Invite alone (AC-M06) | PASS | assertInviteeNoFamilyCaps before accept |
| AC-G4-05: Client-claimed role ignored | PASS | role=parent claimed → membershipRole from Invite |

## OPEN

0

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
