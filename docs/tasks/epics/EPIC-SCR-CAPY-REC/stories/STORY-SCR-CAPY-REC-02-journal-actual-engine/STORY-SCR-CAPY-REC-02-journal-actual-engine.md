# STORY-SCR-CAPY-REC-02 — Journal actual in reconcileEngine

## Meta
- **Key:** `STORY-SCR-CAPY-REC-02-journal-actual-engine`
- **Epic:** `EPIC-SCR-CAPY-REC`
- **Status:** 🟢 Done (P3 2026-10-20T11:47:54Z)
- **Depends:** REC-01
- **Blocks:** REC-03, REC-04
- **Interview:** [INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md](../../../../backlog-stories/capybara-rec/INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md) · **Q0 + Q5 = A locked 2026-10-20**
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-rec/STORY-SCR-CAPY-REC-02-journal-actual-engine.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-rec/STORY-SCR-CAPY-REC-02-journal-actual-engine.md`
- **Package:** `pkg-000030-20261020-capy-rec-02-journal-actual-engine`

Core stays CommonJS. Do not mix ESM. WARN copy and USER-MANUAL stay in REC-03 and REC-04. Do not edit `DailyPaymentsAction.js` in this story.

## Interview lock (этот story)

| Q | Решение | Следствие |
|---|---------|-----------|
| **Q0** | LOCKED | Journal-режим: **не** `queryTransfers` / chunked getLogs |
| **Q5 = A** | Actual из `day`/`payment` в prod NDJSON | Нет строки за день → 0 |

## Зачем
Ядро: `actual_by_day` из журнала (или нули на gap после `lastLogDate`), без RPC-скана логов.

## Scope
- Ветка в [`reconcileEngine.js`](../../../../../packages/core/src/daily-payments/reconcileEngine.js) / helper: source `'journal'`.
- Типичный путь после `lastLogDate`: дней в периоде нет в journal → все `actual=0` → `owed = full expected` (быстро).
- Q5=A: парсить prod NDJSON; для дат периода суммировать `day`/`payment` → `actual`; нет записи → 0.
- Indexer и blockscan ветки не регрессировать.
- Return `reconcileSource: 'journal'`.

## Acceptance Criteria
- [x] Q5 = A зафиксирован
- [x] Journal mode: zero `queryFilterInBlockChunks` / `queryTransfers` (unit mock)
- [x] Gap-only period → owed = sum(dailyRate) за дни
- [x] Days with journal rows → actual from journal amounts
- [x] Indexer+key и forced blockscan paths unchanged

## Вне scope
- Action 2 WARN copy (REC-03)
- USER-MANUAL (REC-04)

## Точки в коде
- `packages/core/src/daily-payments/reconcileEngine.js`
- `packages/core/src/daily-payments/ndjsonLogReader.js` (± extend)
- unit tests reconcile / new journal-actual test

## Task queue (pkg-000030)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-actual-by-day-from-journal](task-scr-capybara-t01-actual-by-day-from-journal/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-export-journal-actual-helper](task-scr-capybara-t02-export-journal-actual-helper/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-engine-branch-journal](task-scr-capybara-t03-engine-branch-journal/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-preserve-indexer-blockscan](task-scr-capybara-t04-preserve-indexer-blockscan/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-unit-gap-and-overlap](task-scr-capybara-t05-unit-gap-and-overlap/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-20T11:47:54Z · npm test 208 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-REC-02-journal-actual-engine.md](story-acceptance-gate-STORY-SCR-CAPY-REC-02-journal-actual-engine.md)
