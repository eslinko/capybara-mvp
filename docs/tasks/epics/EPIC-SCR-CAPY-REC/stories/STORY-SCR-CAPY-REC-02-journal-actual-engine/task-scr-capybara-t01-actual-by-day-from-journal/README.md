## Task workspace — `task-scr-capybara-t01-actual-by-day-from-journal`

- Story: [`../STORY-SCR-CAPY-REC-02-journal-actual-engine.md`](../STORY-SCR-CAPY-REC-02-journal-actual-engine.md)
- Prerequisite: REC-01 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000030-20261020-capy-rec-02-journal-actual-engine`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-02 · t01  
**Scaffolded:** 2026-10-20T11:45:31Z  
**Closed:** 2026-10-20T11:47:54Z  
---

## Task: actualByDayFromJournal

### Цель
Парсер NDJSON → map date→amount (Q5=A).

### Interview lock
Q0 LOCKED, Q5=A. CommonJS only. Do not add WARN text.

### Code Facts
- `ndjsonLogReader.js` has no amount parser. `readLastLogDate` reads the prod file via `getProdLogDir`. Invalid JSON lines are skipped. ENOENT returns null.
- `appendDailyPaymentsLog` writes `day.date` + string `day.actual`, and `payment.paid_total` + a single `payment.date`. `payment.days` is a date list, not an amount.
- Sum inside the period: `day.actual` on `day.date`, plus `payment.paid_total` on `payment.date`. Do not split `paid_total` across `days`. Both contribute when both exist. A missing date is 0. Amounts are bigint.

### AC/DoD
- [x] Prod NDJSON dates in the period map to journal amounts
- [x] A date with no `day` and no `payment` is 0
- [x] `paid_total` is not split across `payment.days`

### Где менять
- `capybara/packages/core/src/daily-payments/ndjsonLogReader.js`

### Out of scope
- Action 2 WARN copy (REC-03)
- USER-MANUAL (REC-04)

### Проверка
Unit in t05. `cd capybara && npm test` at P3.
