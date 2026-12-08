# STORY-SCR-CAPY-JCUT-01 — Store-first journal read + filtered list

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done (P3 2026-11-28T09:40:48Z) · gate PASS · Soft≠Live · await OP P4
- **Parent REQ:** [`../../../../../requirements/14-live-journals-supabase-cutover.md`](../../../../../requirements/14-live-journals-supabase-cutover.md) FR-J03 · AC-J04
- **Architecture:** [`../../../../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md`](../../../../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) (Q1 · U2)
- **Depends:** PGDUR-04 Present
- **Blocks:** JCUT-02 (soft) · JCUT-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`
- **Package:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`
- **Scaffolded:** `2026-11-28T09:13:48Z`
- **Closed:** 2026-11-28T09:40:48Z
- **Lock:** Soft≠Live · store-first when `journalStore` Present · filtered list mode+child · coexistence without store · ≠ invent REQ-14 Done / Live Pass / Phase 3 Done · Live → JCUT-05

## Scope
- Filtered list on journal store (mode + child from payload) — Postgres primary path.
- Debt / advance / daily readers: when `journalStore` Present → store-first events; not file SoT.
- Soft unit without invent Live Pass.

## Out of scope
- Host/CLI/MCP compose inject (JCUT-02) · NDJSON import (JCUT-03) · RLS SQL (JCUT-04) · Live evidence (JCUT-05) · REQ-15 MCP confirm

## Verified current state (Code Facts)
- filtered list Present: `packages/core/src/journals/journalListFilter.js` + Memory/Postgres `listDebt/Advance/ActivityPayloads(filter)` — residual: filter after `select('*')`
- Debt store-first Present: `DebtLedgerAction.eventsFor` → `listDebtPayloads` when store Present
- Advance store-first Present: `AdvanceLedgerAction.eventsFor` parallel
- Daily store-first Present: `ndjsonLogReader` / `reconcileEngine` store opts
- Soft unit Present: `tests/unit/jcut01-store-first-journal-read-filtered-list.test.js` · npm 650
- Host/CLI/MCP inject: **Absent** → JCUT-02 · Live Pass: **Absent** → JCUT-05

## Acceptance Criteria
- [x] Filtered list API Present for debt/advance/(activity as needed) by mode + child
- [x] With store inject in harness: `debt.summary` / advance show-class / daily last-payment projection reads store payloads
- [x] Without store in unit: file/memory path unchanged coexistence
- [x] Soft unit green; Soft≠Live ≠ invent REQ-14 Done

## Точки в коде
- `packages/core/src/journals/PostgresJournalStore.js` · `MemoryJournalStore.js` · `journalListFilter.js`
- `packages/core/src/actions/DebtLedgerAction.js`
- `packages/core/src/actions/AdvanceLedgerAction.js`
- `packages/core/src/daily-payments/ndjsonLogReader.js` · `reconcileEngine.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-filtered-list-api-mode-child | 🟢 Done |
| t02 | task-scr-capybara-t02-debt-ledger-store-first-read | 🟢 Done |
| t03 | task-scr-capybara-t03-advance-ledger-store-first-read | 🟢 Done |
| t04 | task-scr-capybara-t04-daily-reader-store-first-projection | 🟢 Done |
| t05 | task-scr-capybara-t05-soft-unit-store-first-coexistence | 🟢 Done |

## Validation Gate
- [x] t01–t05 Done · AC PASS (store-first · Soft≠Live · ≠ invent REQ-14 Done)
- Soft unit Present · `cd capybara && npm test` → **650**
- Live Pass → JCUT-05
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](./story-acceptance-gate-STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md) **PASS ** `2026-11-28T09:40:48Z`

## Handoff
P3 Execute Done `2026-11-28T09:40:48Z` · tip pkg-000113 · gate PASS · npm 650 · Soft≠Live · residual (Live Pass / Host inject Absent) · await OP P4. No invent Live Pass / REQ-14 Done.
