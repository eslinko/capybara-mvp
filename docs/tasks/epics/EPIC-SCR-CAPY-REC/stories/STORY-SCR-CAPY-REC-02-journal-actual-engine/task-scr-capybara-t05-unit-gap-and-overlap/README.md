## Task workspace — `task-scr-capybara-t05-unit-gap-and-overlap`

- Story: [`../STORY-SCR-CAPY-REC-02-journal-actual-engine.md`](../STORY-SCR-CAPY-REC-02-journal-actual-engine.md)
- Prerequisite: t03, t04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000030-20261020-capy-rec-02-journal-actual-engine`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-02 · t05  
**Scaffolded:** 2026-10-20T11:45:31Z  
**Closed:** 2026-10-20T11:47:54Z  
---

## Task: Unit gap and day overlap

### Цель
Fixture wallet ndjson. Gap period and optional day overlap.

### Interview lock
Q5=A. CommonJS `require`. Do not rename `daily-payments.test.js` or `polygonscan-indexer.test.js`.

### Code Facts
- New file: `capybara/tests/unit/journal-actual.test.js`.
- Gap fixture: period dates absent from the wallet NDJSON → `owedTotal` equals the daily rate times the day count. `queryTransfers` is not called.
- Overlap fixture: a `day` row and a `payment` row contribute `actual` for those dates.
- `queryFilterInBlockChunks` is only reached through `queryTransfers`.

### AC/DoD
- [x] Gap-only period → owed = sum(dailyRate) за дни
- [x] Days with journal rows → actual from journal amounts
- [x] Journal mode: `queryTransfers` is not called
- [x] `cd capybara && npm test` green

### Где менять
- `capybara/tests/unit/journal-actual.test.js`

### Out of scope
- Action 2 WARN copy (REC-03)
- USER-MANUAL (REC-04)

### Проверка
`cd capybara && npm test`
