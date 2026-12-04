# Run summary — STORY-SCR-CAPY-INV-04-host-http-create-invite

- **Date:** 2026-11-25T15:09:37Z (P3) · P4 2026-11-25 · **P6 2026-11-25T15:14:24Z**
- **Phase:** P3 Execute → P4 Audit → **P6 gap closure** (`run_mode=capyinv04_audit_followup`)
- **Package:** pkg-000086-20261125-capy-inv-04-host-http-create-invite (immutable)
- **Result:** gate PASS · AC-G3 · **OPEN=0** · OPEN TASKED = empty
- **Skill:** javascript-pro
- **Deliverables:** `host/inviteHttp.js` · InviteStore on `createAuthRuntime` · `POST /auth/invite` · `tests/unit/host-invite-http-create.test.js` · P6 `host/start.js` honesty
- **Locks:** wire core `createInvite` · no opaque token · DualAuth → `family.members_settings`
- **npm test:** **513** passing (P6 live re-verify)
- **OPEN:** 0 — `G-INV-04-START-HONESTY-REGEX` CLOSED (t06)
- **OOS / honesty:** INV-05 bind · opaque token · EDGE-08 persistence · family onboarding Done **not** claimed (AC-G3-05)
- **P4 report:** [`../../analysis/audit-STORY-SCR-CAPY-INV-04-host-http-create-invite-2026-11-25.md`](../../analysis/audit-STORY-SCR-CAPY-INV-04-host-http-create-invite-2026-11-25.md)

---

## Story / tasks (actualized P6)

| Key | Status | Facts |
|-----|--------|-------|
| **STORY-SCR-CAPY-INV-04** | 🟢 Done · OPEN=0 | AC-G3 5/5 · suite green 513 |
| **t01** mount InviteStore | 🟢 Done | `createAuthRuntime` default InviteStore |
| **t02** HTTP createInvite surface | 🟢 Done | `POST /auth/invite` |
| **t03** wire core createInvite | 🟢 Done | DualAuth → RoleGate via core |
| **t04** fail-closed | 🟢 Done | unauth/non-parent/non-bootstrapped/empty `to` |
| **t05** unit/host harness | 🟢 Done | 9/9 INV-04 file |
| **t06** start honesty regex | 🟢 Done (P6) | `≠ Phase 2 Done; … not claimed` |

## CLOSED (P6)

| ID | Severity | Note |
|----|----------|------|
| **G-INV-04-START-HONESTY-REGEX** | Medium | `start.js` honesty restored · npm 513 |

Incomplete TASKED: **0**.
