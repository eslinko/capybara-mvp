## Task workspace — `task-scr-capybara-t05-tests-and-story-gate`

- Story: [`../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md`](../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md)
- Prerequisite: DEBT-01…07 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000042-20261109-capy-debt-08-programmatic-debt-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-08 · t05  
**Scaffolded:** 2026-11-09T12:08:24Z
**Closed:** 2026-11-09T12:14:37Z  
---

## Task: Tests and story gate

### Цель
Покрыть форму payload и stdout. Gate истории лежит в папке истории, не внутри этой задачи.

### Code Facts
- Сьют: `cd capybara && npm test` (mocha CommonJS). Не Jest.
- Фикстура remainder `943889000000` при decimals 8. Числовой human после снятия символа и пробела тысяч — `9438.89`.
- `action6DebtLedger` без `debtRoot` читает `logs/capybara/debt/`. Тест этот каталог не открывает: временный корень или stub `route`.
- Файл gate: `story-acceptance-gate-STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md` в папке истории. Второй gate внутри задачи не создавать.
- Date gate — только из `--print-utc-now` после работы, и `--verify --check-dates` до story Done.

### AC/DoD
- [x] Human = format raw при текущих decimals (CAPY 8 → как analysis: `943889000000` → `9438.89`)
- [x] Unit + CLI/stdout assert green; story gate PASS

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Новые AC. Живой журнал Tristan/Bastian. Проверка целей эпика.

### Проверка
`cd capybara && npm test` завершается с кодом 0. Stdout содержит один объект с `op` и ожидаемым remainder.
