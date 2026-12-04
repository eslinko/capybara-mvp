# Run summary — STORY-SCR-CAPY-INV-05-host-verify-bind-invite

- **Date:** 2026-11-25T15:32:18Z
- **Phase:** P3 Execute → **P4 Audit** (VAL 2026-11-25)
- **Package:** pkg-000088-20261125-capy-inv-05-host-verify-bind-invite
- **Result:** gate PASS · P4 **PASS** · AC-G4 · **OPEN=0**
- **Skill:** javascript-pro
- **Deliverables:** `host/authHttp.js` (verify → findOpenInviteByTo → bindInviteeAndAccept) · `tests/unit/host-verify-bind-invite.test.js` · scenario Step 3 G4 Present
- **Locks:** role from Invite · Auth-only without invite · mismatch deny · AC-M06 pre-accept · no opaque token
- **npm test (P4 verify):** **524** passing · INV-05 harness **5/5**
- **OPEN:** 0
- **OOS / honesty:** INV-06 Miguel env · opaque token · live MetaMask Pass **not** claimed · family onboarding Done **not** claimed
- **P4 report:** [`../../analysis/audit-STORY-SCR-CAPY-INV-05-host-verify-bind-invite-2026-11-25.md`](../../analysis/audit-STORY-SCR-CAPY-INV-05-host-verify-bind-invite-2026-11-25.md)

---

## Story / tasks (actualized P4)

| Key | Status | Auditor facts |
|-----|--------|---------------|
| **STORY-SCR-CAPY-INV-05** | 🟢 Done · P4 **PASS** · OPEN=0 | AC-G4 5/5 · suite 524 |
| **t01** resolve-open-invite-by-to | 🟢 Done **Pass** | `findOpenInviteByTo` on verify |
| **t02** wire-bind-invitee-and-accept | 🟢 Done **Pass** | `bindInviteeAndAccept` |
| **t03** no-invite-auth-only-path | 🟢 Done **Pass** | `inviteAccepted: false` |
| **t04** ac-m06-pre-accept | 🟢 Done **Pass** | `assertInviteeNoFamilyCaps` |
| **t05** unit-host-harness | 🟢 Done **Pass** | host-verify-bind-invite.test.js 5/5 |

Incomplete TASKED: **0**. Gaps OPEN: **none**.

## Key paths

- `capybara/host/authHttp.js`
- `capybara/packages/core/src/invite/bindInvitee.js` (reuse)
- `capybara/tests/unit/host-verify-bind-invite.test.js`
- `capybara/docs/manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`
