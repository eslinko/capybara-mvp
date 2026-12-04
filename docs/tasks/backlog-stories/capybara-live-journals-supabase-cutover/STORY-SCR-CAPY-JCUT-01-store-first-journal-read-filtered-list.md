# STORY-SCR-CAPY-JCUT-01 — Store-first journal read + filtered list

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done Soft (P3 `2026-11-28T09:40:48Z` · P4 OPEN=0 Soft≠Live) · gate PASS Soft · Soft residual · audit Present
- **Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) FR-J03 · AC-J04
- **Architecture:** [`../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md`](../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) (Q1 · U2)
- **Depends:** Soft PGDUR-04 Present
- **Blocks:** JCUT-02 (soft) · JCUT-05
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:05:35Z`
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list/`](../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list/) · pkg-000113
- **Scaffolded (PLAN_APPLY):** `2026-11-28T09:13:48Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Soft Done honesty
- **Closed (P3):** `2026-11-28T09:40:48Z` · Soft≠Live · ≠ invent Live Pass / REQ-14 Done

## Scope
- Filtered list on journal store (mode + child from payload) — Postgres primary path.
- Debt / advance / daily readers: when `journalStore` Present → store-first events; not file SoT.
- Soft unit without invent Live Pass.

## Out of scope
- Host/CLI/MCP compose inject (JCUT-02) · NDJSON import (JCUT-03) · RLS SQL (JCUT-04) · Live evidence (JCUT-05) · REQ-15 MCP confirm

## Verified current state
- Soft filtered list API Present: [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) `listDebt/Advance/ActivityPayloads(filter)` + [`journalListFilter.js`](../../../../packages/core/src/journals/journalListFilter.js) — Soft residual: filter after `select('*')` (not Postgres pushdown)
- Debt store-first: [`DebtLedgerAction.js`](../../../../packages/core/src/actions/DebtLedgerAction.js) `eventsFor` → `listDebtPayloads` when store Present
- Advance store-first: [`AdvanceLedgerAction.js`](../../../../packages/core/src/actions/AdvanceLedgerAction.js) parallel
- Daily store-first: [`ndjsonLogReader.js`](../../../../packages/core/src/daily-payments/ndjsonLogReader.js) · [`reconcileEngine.js`](../../../../packages/core/src/daily-payments/reconcileEngine.js)
- Soft unit: `tests/unit/jcut01-store-first-journal-read-filtered-list.test.js` Present
- Host/CLI/MCP inject: **Absent** → JCUT-02

## Acceptance Criteria
- [x] Filtered list API Present for debt/advance/activity by mode + child Soft
- [x] With store inject in Soft harness: debt / advance / daily projection reads store payloads Soft
- [x] Without store in unit: file/memory path unchanged Soft coexistence
- [x] Soft unit green Soft≠Live ≠ invent REQ-14 Done / Live Pass

## Technical solution

1. **Store API (U2):** optional `{mode, child}` filter on `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` — Soft in-process filter MVP (arch residual vs server-side `.eq`).
2. **Readers (Q1):** when `journalStore` Present → store-first events; Absent → file Soft coexistence unchanged.
3. **Soft unit only:** Live Pass / inject → JCUT-02 / JCUT-05 (Q9).

## Точки в коде
- [`../../../../packages/core/src/journals/PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js)
- [`../../../../packages/core/src/journals/journalListFilter.js`](../../../../packages/core/src/journals/journalListFilter.js)
- [`../../../../packages/core/src/actions/DebtLedgerAction.js`](../../../../packages/core/src/actions/DebtLedgerAction.js)
- [`../../../../packages/core/src/actions/AdvanceLedgerAction.js`](../../../../packages/core/src/actions/AdvanceLedgerAction.js)
- [`../../../../packages/core/src/daily-payments/ndjsonLogReader.js`](../../../../packages/core/src/daily-payments/ndjsonLogReader.js) · `reconcileEngine.js`

## Dependencies
Soft: PGDUR-04. Hard: —

## Technical subtasks

| ID | Название | Кратко | Status |
|----|----------|--------|--------|
| t01 | filtered-list-api-mode-child | Filter list* by mode+child Soft. **Arch:** [`01-…`](../../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) U2 | 🟢 Done Soft |
| t02 | debt-ledger-store-first-read | `eventsFor` → `listDebtPayloads` when Present. **Arch:** 01 Q1 | 🟢 Done Soft |
| t03 | advance-ledger-store-first-read | Advance `eventsFor` store-first. **Arch:** 01 Q1 | 🟢 Done Soft |
| t04 | daily-reader-store-first-projection | ndjsonLogReader/reconcile store-first. **Arch:** 01 Q1 | 🟢 Done Soft |
| t05 | soft-unit-store-first-coexistence | Unit Present/Absent Soft≠Live. **Arch:** 00 Q9 | 🟢 Done Soft |

## Validation Gate
- Soft unit/harness for store-first read + filtered list — Soft Present · npm **650**
- Live Pass → JCUT-05 · Host inject → JCUT-02
- Gate PASS Soft `2026-11-28T09:40:48Z` · Soft≠Live · ≠ invent REQ-14 Done / Live Pass
- P4 OPEN=0 Soft≠Live · Soft residual (Live Pass → JCUT-05 · Host inject → JCUT-02) · ≠ invent REQ-14 Done
