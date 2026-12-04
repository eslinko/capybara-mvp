# STORY-SCR-CAPY-EDGE-04 — Operator manual + live-proof honesty

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T11:44:40Z · pkg-000070 · gate PASS · await OP P4/P8)
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) §2 Operator manual · AC-I06 · AC-I07
- **Architecture:** [`../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md`](../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) · [`00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md)
- **Depends:** EDGE-01, EDGE-02, EDGE-03
- **Execution skill:** `code-documenter`
- **Materialized:** `2026-11-22T11:17:55Z`

## Scope
- Operator manual under `docs/manuals/` (exact filename in P1.3): env checklist, `/auth`+bootstrap steps, probe deny/allow, **in-memory residual after redeploy**, pointer that MetaMask terminal POC = REQ-10.
- Explicit: `npm test` alone ≠ Phase 2 identity Done (AC-I06).
- Live verify notes against Railway host URL when edge deployed (commands; no invent REQ-10 body).

## Out of scope
- Implementing REQ-10 POC · REQ-09 live port · new HTTP features beyond EDGE-01…03

## Verified current state
- Operator manual **Present:** [`../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md`](../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md)
- Remote health Present (HOST-03); remote identity edge **residual** (no invent PASS)

## Acceptance Criteria
- [x] Manual Present with bootstrap/verify steps (AC-I07)
- [x] Manual states unit-alone ≠ Done (AC-I06)
- [x] Documents `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` separation + redeploy residual
- [x] Points to REQ-10 for MetaMask POC when Present

## Точки в коде
- Deliverable: [`../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md`](../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md)
- Cross-link REQ-08 / arch-08 / HOST-03 Railway health URL

## Dependencies
EDGE-01, EDGE-02, EDGE-03.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Manual draft | Env + flows + residual. **Arch:** [`03-env-verify-coexistence-residual.md`](../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) |
| t02 | AC-I06 honesty | Unit ≠ Done |
| t03 | Live section | Railway verify commands / residual if edge not yet remote |

## Validation Gate
- [x] Manual on disk + links; no claim Phase 2 Done without live edge proof (2026-11-22T11:44:40Z)
