# STORY-SCR-CAPY-REC-02 — Journal actual in reconcileEngine

## Meta
- **Key:** `STORY-SCR-CAPY-REC-02-journal-actual-engine`
- **Epic:** `EPIC-SCR-CAPY-REC`
- **Status:** 🟢 Done (P3 2026-10-20T11:47:54Z) · pkg-000030 · gate PASS
- **Depends:** REC-01
- **Blocks:** REC-03, REC-04
- **Interview:** Q0 + **Q5 = A** locked 2026-10-20
- **Execution skill:** `javascript-pro`

## Interview lock (этот story)

| Q | Решение | Следствие |
|---|---------|-----------|
| **Q0** | LOCKED | Journal-режим: **не** `queryTransfers` / chunked getLogs |
| **Q5 = A** | Actual из `day`/`payment` в prod NDJSON | Нет строки за день → 0 |

## Зачем
Ядро: `actual_by_day` из журнала (или нули на gap после `lastLogDate`), без RPC-скана логов.

## Scope
- Ветка в [`reconcileEngine.js`](../../../packages/core/src/daily-payments/reconcileEngine.js) / helper: source `'journal'`.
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

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | `actualByDayFromJournal` | Парсер NDJSON → map date→amount (Q5=A) |
| t02 | Wire helper | Export from ndjsonLogReader или соседний module |
| t03 | Engine branch journal | Skip fetchTransferEvents; source=`journal` |
| t04 | Preserve indexer/blockscan | Существующие tests green |
| t05 | Unit: gap + optional day overlap | Fixture wallet ndjson |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-20T11:47:54Z · npm test 208 passing
