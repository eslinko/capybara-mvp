# Run summary — STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy

- **Date:** 2026-11-25T15:45:13Z
- **Phase:** P3 Execute → **P4 Audit** (VAL 2026-11-25)
- **Package:** pkg-000090-20261125-capy-edge-08-membership-invite-survive-redeploy
- **Result:** gate PASS · P4 **PASS** · disposition **Residual continued** · AC-G8 · **OPEN=0** TASKED
- **Skill:** javascript-pro
- **Deliverables:** `docs/manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md` · IDENTITY §4 · scenario G8 warn · arch residual · `tests/unit/edge08-membership-invite-redeploy-residual.test.js`
- **Locks:** no invent Phase 3 DDL · sessions/SignToken TTL allowed · npm/docs ≠ durability Done
- **Code verify:** `createAuthRuntime` still `new MembershipStore()` / `new InviteStore()` (in-memory)
- **npm test (P4 verify):** **531** passing · EDGE-08 harness **4/4**
- **OPEN:** 0 TASKED · durability Present Absent (Residual labeled)
- **OOS / honesty:** durable store / schema invent **not** claimed · multi-step live Pass across redeploy **not** claimed
- **P4 report:** [`../../analysis/audit-STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy-2026-11-25.md`](../../analysis/audit-STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy-2026-11-25.md)

---

## Story / tasks (actualized P4)

| Key | Status | Auditor facts |
|-----|--------|---------------|
| **STORY-SCR-CAPY-EDGE-08** | 🟢 Done · Residual continued · P4 **PASS** · OPEN=0 | AC-G8-03/04 Pass · 01/02 Residual |
| **t01** durability-requirement | 🟢 Done **Pass** (docs) | requirement · Present Absent |
| **t02** session-sign-token-residual | 🟢 Done **Pass** | Bearer/SignToken carve-out |
| **t03** residual-until-present | 🟢 Done **Pass** | scenario + manuals warn |
| **t04** post-redeploy-verify-criterion | 🟢 Done **Pass** (docs) | criterion · not exercised |

Incomplete TASKED: **0**. Gaps OPEN TASKED: **none**. Residual: R-G8-DURABILITY (in-memory).

## Key paths

- `capybara/host/authHttp.js` (in-memory MembershipStore + InviteStore)
- `capybara/docs/manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`
- `capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
- `capybara/docs/manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`
- `capybara/tests/unit/edge08-membership-invite-redeploy-residual.test.js`
