# Run summary — STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap

- **Date:** 2026-11-25T14:56:09Z
- **Phase:** P3 Execute → **P4 Audit** (VAL 2026-11-25)
- **Package:** pkg-000084-20261125-capy-auth-05-founder-first-dual-sign-bootstrap
- **Result:** gate PASS · P4 **PASS** · OPEN=0
- **Skill:** code-documenter
- **Deliverables:** `docs/manuals/FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md` · scenario Step 1 A1 · IDENTITY §3.2 lock
- **Locks:** A1 dual proof → one bootstrap · rejected A2 · Sign alone ≠ founder
- **Code verify:** `assertBootstrapInput` both proofs · `bootstrapPoolAndFounder` founder+pool · `/auth/verify` Auth-only
- **OPEN:** 0
- **OOS:** invent split-bootstrap · invite HTTP · live Pass invent · P8
- **P4 report:** [`../../analysis/audit-STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap-2026-11-25.md`](../../analysis/audit-STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap-2026-11-25.md)

---

## Story / tasks (actualized P4)

| Key | Status | Auditor facts |
|-----|--------|---------------|
| **STORY-SCR-CAPY-AUTH-05** | 🟢 Done · P4 **PASS** · OPEN=0 | A1 contract Present · code aligns |
| **t01** dual-proof-one-bootstrap | 🟢 Done · AC-G2-02 **Pass** | FOUNDER-FIRST §2 · IDENTITY §3.2 · both proofs required |
| **t02** sign-alone-not-founder | 🟢 Done · AC-G2-01 **Pass** | verify ≠ MembershipStore · founder only via bootstrap |
| **t03** align-scenario-identity | 🟢 Done **Pass** | Scenario Step 1 A1 · IDENTITY §3.2 |
| **t04** nonclaim-split-bootstrap | 🟢 Done · AC-G2-03 **Pass** | rejected A2 · no founder-only API |

Incomplete TASKED: **0**. Residual honesty F-INFO-01 (live Pass not claimed) ≠ OPEN.
