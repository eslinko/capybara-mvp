# Run summary — STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list

- **UTC:** 2026-11-28T09:40:48Z (P3)
- **Phase:** P3 Execute Done Soft · await OP **P4** (do not self-advance)
- **Pkg:** pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list
- **Result:** gate **PASS Soft** · OPEN TASKED=0 · Soft≠Live · **Soft residual** (Live Pass Absent · Host inject Absent)
- **npm test:** **650** passing Soft
- **Skill:** javascript-pro
- **Soft≠Live:** ≠ invent Live Pass / REQ-14 Done / Phase 3 Done · Live → JCUT-05 · Host/CLI/MCP inject → JCUT-02
- **Claims (code):** `packages/core/src/journals/journalListFilter.js` · `MemoryJournalStore.js` · `PostgresJournalStore.js` · `DebtLedgerAction.js` · `AdvanceLedgerAction.js` · `ndjsonLogReader.js` · `reconcileEngine.js` · `tests/unit/jcut01-store-first-journal-read-filtered-list.test.js`
- **capybara_input_package:** `capybara/docs/tasks/capybara-active-packages/pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list.yaml`

## Story / tasks

| Key | Status | Facts |
|-----|--------|-------|
| **STORY-SCR-CAPY-JCUT-01** | 🟢 Done Soft · gate **PASS Soft** | store-first + filtered list Soft |
| **t01** filtered-list-api-mode-child | 🟢 Done Soft | Soft filter mode+child · residual after select |
| **t02** debt-ledger-store-first-read | 🟢 Done Soft | eventsFor store-first Soft |
| **t03** advance-ledger-store-first-read | 🟢 Done Soft | eventsFor store-first Soft |
| **t04** daily-reader-store-first-projection | 🟢 Done Soft | actualByDay/readLastLogDate Soft |
| **t05** soft-unit-store-first-coexistence | 🟢 Done Soft | jcut01 · npm 650 Soft≠Live |

Incomplete TASKED: **0**. Soft residual: Live Pass Absent · Host inject Absent · Postgres pushdown Absent.

## Handoff

P3 **Done Soft** · Soft residual · Soft≠Live · await OP P4. Do not self-advance.
