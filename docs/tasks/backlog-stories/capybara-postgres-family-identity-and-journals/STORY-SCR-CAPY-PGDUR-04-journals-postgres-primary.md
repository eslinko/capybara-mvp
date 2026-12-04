# STORY-SCR-CAPY-PGDUR-04 — Journals Postgres primary (activity/advance/debt)

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T18:44:04Z) · gate PASS · OPEN=0 · Soft≠Live · source retained
- **Parent REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) §2 2B · FR-P04 · AC-P04
- **Architecture:** [`../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md`](../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md) · [`04-migration-coexistence-residual.md`](../../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md)
- **Proposal matrix:** C7 · C8 · AC-P04 — [`../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** PGDUR-01
- **Blocks:** PGDUR-05
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T17:47:34Z`
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary/`](../../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary/) · pkg-000101 · Soft≠Live · await OP P4

## Scope
- Core journal writer seam: activity + advance + debt → Postgres **primary** tables `activity_journal_entries`, `advance_journal_entries`, `debt_journal_entries`.
- Preserve `mode` ∈ {`mock`,`gfl_reality`}.
- Dual-write-as-goal **not** required. NDJSON bulk import **not** Accept gate (files = archive residual).

## Out of scope
- Mandatory historical NDJSON import · Mongo · Express journal API · MCP · invent table names beyond lock

## Verified current state
- `packages/core/src/journals/` Present · writers `journalStore` → Postgres primary
- NDJSON = archive residual when store Present · Soft≠Live · live → PGDUR-05

## Acceptance Criteria
- [x] AC-P04: activity, advance, debt history uses Postgres as primary; mock/reality intact via `mode`
- [x] New writes do not treat NDJSON as sole SoT
- [x] Unit for writer seam; live read proof → PGDUR-05
- [x] Docs alone ≠ Done

## Точки в коде
- [`../../../../packages/core/src/daily-payments/ndjsonLogWriter.js`](../../../../packages/core/src/daily-payments/ndjsonLogWriter.js)
- [`../../../../packages/core/src/advance/advanceWriter.js`](../../../../packages/core/src/advance/advanceWriter.js)
- [`../../../../packages/core/src/debt/debtWriter.js`](../../../../packages/core/src/debt/debtWriter.js)

## Dependencies
Hard: PGDUR-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Activity writer → Postgres | `activity_journal_entries` + `mode` |
| t02 | Advance writer → Postgres | `advance_journal_entries` + `mode` |
| t03 | Debt writer → Postgres | `debt_journal_entries` + `mode` |
| t04 | NDJSON residual honesty | archive; import not gate |

## Validation Gate
- [ ] AC-P04 unit · live → PGDUR-05 · no invent Pass
