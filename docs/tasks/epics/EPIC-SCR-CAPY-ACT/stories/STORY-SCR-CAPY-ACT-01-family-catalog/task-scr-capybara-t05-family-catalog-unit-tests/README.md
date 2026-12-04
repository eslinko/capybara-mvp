## Task workspace — `task-scr-capybara-t05-family-catalog-unit-tests`

- Story: [`../STORY-SCR-CAPY-ACT-01-family-catalog.md`](../STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Prerequisite: t01–t04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T13:44:06Z)  
**Wave:** `pkg-000008-20260928-capy-act-01-family-catalog`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story AC cascade · digit-scale · ru custom_only  
---

## Task: test — family catalog unit suite

### Цель
Новые mocha unit tests в `capybara/tests/unit/` на cascade override, `score_digit_scale`, `ru` custom_only — green.

### Почему это важно
Три unit AC Story; без регрессии baseline `npm test`.

### Факты из кода
1. Test runner: `capybara/package.json` → `mocha 'tests/unit/**/*.test.js' --config tests/.mocharc.json`.
2. Existing suites: `capybara/tests/unit/*.test.js` (config, charge, daily-payments, …).
3. Catalog test file **отсутствует**.

### Gap / Проблема
Нет unit coverage для family-catalog AC.

### AC/DoD
- [x] (P0) Unit: cascade override (subtype перебивает system) — green.
- [x] (P0) Unit: `score_digit_scale` examples + `0` → no payout — green.
- [x] (P0) Unit: `ru` payout mode = custom_only — green.
- [x] (P0) `cd capybara && npm test` — no baseline regression.

### Где менять код
- `capybara/tests/unit/family-catalog.test.js` (или эквивалентное имя)

### Out of scope
- Story gate file (t06); product features outside catalog

### Проверка
```bash
cd capybara && npm test
```
