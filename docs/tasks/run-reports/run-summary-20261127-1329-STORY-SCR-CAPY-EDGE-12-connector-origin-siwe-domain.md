# Run summary — STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain

- **Date:** 2026-11-27T13:29:40Z
- **Phase:** P3 Execute → **P4 Audit** (VAL 2026-11-27)
- **Package:** pkg-000096-20261127-capy-edge-12-connector-origin-siwe-domain
- **Result:** gate PASS · P4 **PASS** · **OPEN=0**
- **Skill:** javascript-pro
- **Deliverables:** `host/authHttp.js` (Origin→SIWE domain/URI · refuse defaults) · `tests/unit/host-edge12-connector-siwe-origin.test.js` · `IDENTITY-HTTP-EDGE-MANUAL.md`
- **Locks:** Soft≠Live · no Chain ID invent · exact UTF-8 message · no EDGE-11 CORS invent
- **npm test (P4 verify):** **567** passing · EDGE-12 harness **7/7**
- **OPEN:** 0 TASKED
- **OOS / honesty:** Live Connector Pass Residual · WPROOF-10 Live evidence-gated · Chain ID OOS
- **P4 report:** [`../../analysis/audit-STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain-2026-11-27.md`](../../analysis/audit-STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain-2026-11-27.md)

---

## Story / tasks (actualized P4)

| Key | Status | Auditor facts |
|-----|--------|---------------|
| **STORY-SCR-CAPY-EDGE-12** | 🟢 Done · P4 **PASS** · OPEN=0 | AC-EDGE-12-01…05 · suite 567 |
| **t01** read-challenge-origin | 🟢 Done **Pass** | allowlisted Origin → SIWE opts |
| **t02** pass-domain-uri-into-siwe | 🟢 Done **Pass** | domain=host · URI=absolute origin |
| **t03** refuse-capybara-local-defaults | 🟢 Done **Pass** | assert + harness exclude defaults |
| **t04** soft-live-honesty-harness | 🟢 Done **Pass** | Soft≠Live · verify exact message |

Incomplete TASKED: **0**. Gaps OPEN: **none**.

## Key paths

- `capybara/host/authHttp.js`
- `capybara/packages/core/src/auth/issueChallenge.js`
- `capybara/packages/core/src/auth/buildSiweClassMessage.js`
- `capybara/tests/unit/host-edge12-connector-siwe-origin.test.js`
- `capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
- gate: `…/story-acceptance-gate-STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md`
