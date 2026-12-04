## Task workspace — `task-scr-capybara-t04-debt-overdue-tallinn`

- Story: [`../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`](../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-02 · t04  
**Scaffolded:** 2026-10-26T20:22:45Z  
**Closed:** 2026-10-26T20:32:25Z  
---

## Task: Overdue Tallinn helper

### Цель
Due `YYYY-MM-DD` Europe/Tallinn; просрочка со следующего местного дня. Без due — не просрочен.

### Code Facts
- `packages/core/src/daily-payments/dateUtils.js` exports UTC helpers only (`utcToday`, `addUtcDays`). No `Europe/Tallinn`.
- Do not use `utcToday` as the overdue clock. Do not edit `dateUtils.js`.
- Stay CommonJS.

### AC/DoD
- [x] AC-08: no due is never overdue; a due date becomes overdue on the next Tallinn day
- [x] AC-09 (пересчёт due API): moving or clearing the due date recomputes overdue
- [x] The due calendar day itself is not overdue

### Где менять
- `capybara/packages/core/src/debt/**` overdue helper

### Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI; USER-MANUAL

### Проверка
Unit cases around a Tallinn midnight, including DST. History of the due change is data for the API, not a CLI.
