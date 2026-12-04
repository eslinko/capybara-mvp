## Task workspace — `task-scr-capybara-t06-debt-unit-fixtures`

- Story: [`../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`](../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md)
- Prerequisite: t01, t02, t03, t04, t05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000035-20261026-capy-debt-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-01 · t06  
**Scaffolded:** 2026-10-26T19:57:41Z  
**Closed:** 2026-10-26T20:08:14Z  
---

## Task: Unit fixtures

### Цель
Fixture journal → remainder; mock/prod и scope isolation.

### Code Facts
- Tests live in `capybara/tests/unit/**` and use CommonJS.
- Gate command is `cd capybara && npm test`.

### AC/DoD
- [x] Unit: create/fine/forgive events → projected remainder matches REQ §3 / AC-25 foundation
- [x] Mock vs prod paths isolated (prep AC-18)
- [x] Scope isolation: смена chain/token/pool не смешивает журналы (prep AC-23)
- [x] Payment journal files unchanged by Debt writer
- [x] `cd capybara && npm test` green

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL

### Проверка
`cd capybara && npm test`
