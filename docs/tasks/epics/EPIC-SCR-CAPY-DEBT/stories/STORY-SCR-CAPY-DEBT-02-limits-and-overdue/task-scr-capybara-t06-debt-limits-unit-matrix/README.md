## Task workspace — `task-scr-capybara-t06-debt-limits-unit-matrix`

- Story: [`../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`](../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md)
- Prerequisite: t01, t02, t03, t04, t05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-02 · t06  
**Scaffolded:** 2026-10-26T20:22:45Z  
**Closed:** 2026-10-26T20:32:25Z  
---

## Task: Unit matrix

### Цель
AC-08…14 и fail-closed config. Example без семейных секретов.

### Code Facts
- Tests live in `capybara/tests/unit/**` and use CommonJS.
- Gate command is `cd capybara && npm test`.

### AC/DoD
- [x] AC-08, AC-09 (пересчёт due API), AC-10…14 (unit + fixture journal)
- [x] AC-19: invalid limit config → clear error
- [x] Example template committed; no family secrets
- [x] `cd capybara && npm test` green

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI; USER-MANUAL

### Проверка
`cd capybara && npm test`
