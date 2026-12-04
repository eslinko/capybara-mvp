## Task workspace — `task-scr-capybara-t06-unit-fixtures`

- Story: [`../STORY-SCR-CAPY-ADV-01-journal-and-projection.md`](../STORY-SCR-CAPY-ADV-01-journal-and-projection.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000044-20261110-capy-adv-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-01 · t06  
**Scaffolded:** 2026-11-10T12:26:52Z  
---

## Task: Unit fixtures

### Цель
Покрыть четыре AC истории на временных журналах. Gate лежит в папке истории, не внутри этой задачи.

### Code Facts
- Сьют: `cd capybara && npm test` (mocha CommonJS). Не Jest.
- Живые `logs/capybara/advance/`, debt и payment не открывать.
- Файл gate: `story-acceptance-gate-STORY-SCR-CAPY-ADV-01-journal-and-projection.md` в папке истории.
- Date gate — только из `--print-utc-now` после работы, и `--verify --check-dates` до story Done.

### AC/DoD
- [x] Unit: issue → open remainder; settle/forgive events → 0 (foundation AC-01/07)
- [x] Mock vs prod paths isolated (prep AC-09)
- [x] Scope/child isolation (prep AC-12)
- [x] Debt + payment NDJSON unchanged by Advance writer (prep AC-11)

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Новые AC. CLI. USER-MANUAL. Цели эпика.

### Проверка
`cd capybara && npm test` завершается с кодом 0.
