# Run summary — STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof

- **Date:** 2026-11-25T15:52:36Z
- **Phase:** P3 Execute → **P4 Audit** (VAL 2026-11-25)
- **Package:** pkg-000091-20261125-capy-edge-09-live-acl-profile-self-proof
- **Result:** gate PASS · P4 **PASS** · disposition **Residual continued** · AC-G9 · **OPEN=0** TASKED
- **Skill:** javascript-pro
- **Deliverables:** `docs/manuals/LIVE-ACL-PROFILE-SELF-PROOF.md` · `evidence/live-acl-profile-self-unauth-deny-result.md` (Pass) · `evidence/live-acl-profile-self-residual.md` · scenario Step 6 · IDENTITY §5.2 · gap G9 · `tests/unit/edge09-live-acl-profile-self-honesty.test.js`
- **Locks:** no invent founder/cast Pass · npm ≠ REQ-08 / Phase 2 Done (AC-I06)
- **Live claim (P4 re-verify):** Railway `capybara-mvp.up.railway.app` unauth `profile.self` → **401** `EAUTH_DUAL_DENY` / `EAUTH_SESSION_MISSING` · founder Bearer **not** exercised
- **npm test (P4 verify):** **535** passing · EDGE-09 harness **4/4**
- **OPEN:** 0 TASKED · Residual labeled R-G9-FOUNDER-ALLOW · R-G9-CAST
- **OOS / honesty:** REQ-08 Accepted **not** claimed · Phase 2 Done **not** claimed · founder allow Pass **not** invented
- **P4 report:** [`../../analysis/audit-STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof-2026-11-25.md`](../../analysis/audit-STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof-2026-11-25.md)

---

## Story / tasks (actualized P4)

| Key | Status | Auditor facts |
|-----|--------|---------------|
| **STORY-SCR-CAPY-EDGE-09** | 🟢 Done · Residual continued · P4 **PASS** · OPEN=0 | AC-G9-01/04 Pass · 02/03 Residual |
| **t01** live-unauth-deny | 🟢 Done **Pass** | live 401 DualAuth (P4 re-curl) |
| **t02** live-founder-allow | 🟢 Done **Residual** | Bearer not exercised |
| **t03** optional-cast-roles | 🟢 Done **Residual / skip** | cast live Absent |
| **t04** ac-i06-evidence-path | 🟢 Done **Pass** | checklist + unit honesty |

Incomplete TASKED: **0**. Gaps OPEN TASKED: **none**.

## Key paths

- `capybara/docs/manuals/LIVE-ACL-PROFILE-SELF-PROOF.md`
- `capybara/docs/manuals/evidence/live-acl-profile-self-unauth-deny-result.md`
- `capybara/docs/manuals/evidence/live-acl-profile-self-residual.md`
- `capybara/docs/manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md` (Step 6)
- `capybara/tests/unit/edge09-live-acl-profile-self-honesty.test.js`
- `capybara/host/capabilityProbe.js`
