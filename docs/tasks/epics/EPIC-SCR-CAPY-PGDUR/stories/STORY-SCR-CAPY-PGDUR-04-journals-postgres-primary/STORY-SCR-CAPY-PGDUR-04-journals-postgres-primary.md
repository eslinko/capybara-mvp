# STORY-SCR-CAPY-PGDUR-04 — Journals Postgres primary (activity/advance/debt)

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T18:44:04Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/12-postgres-family-identity-and-journals.md`](../../../../../requirements/12-postgres-family-identity-and-journals.md) §2 2B · FR-P04 · AC-P04
- **Architecture:** [`../../../../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md`](../../../../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md) · [`04-migration-coexistence-residual.md`](../../../../../architecture/12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md)
- **Proposal matrix:** C7 · C8 · AC-P04 — [`../../../../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../../../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** PGDUR-01
- **Blocks:** PGDUR-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md`
- **Package:** `pkg-000101-20261127-capy-pgdur-04-journals-postgres-primary`
- **Scaffolded:** `2026-11-27T18:38:37Z`
- **Closed (P3):** `2026-11-27T18:44:04Z`
- **Lock:** Soft≠Live · Postgres primary · mode mock|gfl_reality · dual-write-as-goal not required · NDJSON archive residual · no invent AC · ≠ invent REQ-12 Done / Live Pass · live read → PGDUR-05

## Scope
- Core journal writer seam: activity + advance + debt → Postgres **primary** tables `activity_journal_entries`, `advance_journal_entries`, `debt_journal_entries`.
- Preserve `mode` ∈ {`mock`,`gfl_reality`}.
- Dual-write-as-goal **not** required. NDJSON bulk import **not** Accept gate (files = archive residual).

## Out of scope
- Mandatory historical NDJSON import · Mongo · Express journal API · MCP · invent table names beyond lock

## Verified current state
- `packages/core/src/journals/` Present · writers accept `journalStore` → Postgres/memory primary
- NDJSON under `logs/capybara/` = archive residual when store Present
- Soft≠Live: unit/docs ≠ invent Live Pass / REQ-12 Done · live → PGDUR-05

## Acceptance Criteria
- [x] AC-P04: activity, advance, debt history uses Postgres as primary; mock/reality intact via `mode`
- [x] New writes do not treat NDJSON as sole SoT
- [x] Unit for writer seam; live read proof → PGDUR-05
- [x] Docs alone ≠ Done

## Точки в коде
- [`../../../../../../packages/core/src/journals/`](../../../../../../packages/core/src/journals/)
- [`../../../../../../packages/core/src/daily-payments/ndjsonLogWriter.js`](../../../../../../packages/core/src/daily-payments/ndjsonLogWriter.js)
- [`../../../../../../packages/core/src/advance/advanceWriter.js`](../../../../../../packages/core/src/advance/advanceWriter.js)
- [`../../../../../../packages/core/src/debt/debtWriter.js`](../../../../../../packages/core/src/debt/debtWriter.js)

## Dependencies
Hard: PGDUR-01.

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-activity-writer-postgres | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-advance-writer-postgres | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-debt-writer-postgres | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-ndjson-residual-honesty | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t04 Done · AC-P04 unit · live → PGDUR-05 · no invent Pass
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md`](./story-acceptance-gate-STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md) **PASS** · Date 2026-11-27T18:44:04Z · npm 594

## Handoff
P3 Execute Done `2026-11-27T18:44:04Z` · tip pkg-000101 · gate PASS · **P4 PASS** · OPEN=0 · Soft≠Live. VAL does not advance phases.
