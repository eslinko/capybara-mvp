# STORY-SCR-CAPY-EDGE-04 — Operator manual + live-proof honesty

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T11:44:40Z)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) §2 Operator manual · AC-I06 · AC-I07
- **Architecture:** [`../../../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md`](../../../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md)
- **Depends:** EDGE-01, EDGE-02, EDGE-03
- **Execution skill:** `code-documenter`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md`
- **Package:** `pkg-000070-20261122-capy-edge-04-operator-manual-live-honesty`
- **Scaffolded:** `2026-11-22T11:41:50Z`
- **P3 Done:** `2026-11-22T11:44:40Z`
- **P1.3 picks:** manual path `docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`

## Scope
- Operator manual: env checklist, `/auth`+bootstrap, probe deny/allow, in-memory residual after redeploy, REQ-10 pointer.
- AC-I06: unit/`npm test` alone ≠ Phase 2 Done.
- Live: HOST-03 health cited; remote identity edge residual (no invent PASS).

## Out of scope
- Implementing REQ-10 POC · REQ-09 live port · new HTTP features beyond EDGE-01…03

## Verified current state (as-of-P3)
- Manual **Present:** `docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
- Pointer from `docs/manuals/USER-MANUAL.md`
- Remote `/auth`/probe: **residual** (not claimed Present)

## Acceptance Criteria
- [x] Manual Present with bootstrap/verify steps (AC-I07)
- [x] Manual states unit-alone ≠ Done (AC-I06)
- [x] Documents `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` separation + redeploy residual
- [x] Points to REQ-10 for MetaMask POC when Present

## Точки в коде
- `capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
- Cross-link: `docs/manuals/USER-MANUAL.md`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-manual-draft | 🟢 Done |
| t02 | task-scr-capybara-t02-ac-i06-honesty | 🟢 Done |
| t03 | task-scr-capybara-t03-live-section | 🟢 Done |

## Validation Gate
- [x] Manual on disk + links; no claim Phase 2 Done without live edge proof
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md) **PASS**
