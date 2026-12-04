## Task workspace — `task-scr-capybara-t06-unit-settle-intent`

- Story: [`../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`](../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
- Prerequisite: ADV-01 Done, ADV-03 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-04 · t06  
**Scaffolded:** 2026-11-10T16:52:55Z  
---

## Task: Unit settle and intent

### Цель
Offline/mock: intent, затем mock clawback, затем settled. Payment NDJSON не меняется. Debt не меняется. Повтор закрытого — ошибка. Нехватка баланса оставляет аванс открытым.

### Code Facts
- Сьют: `cd capybara && npm test`.
- Gate story лежит в папке story, не внутри t06.

### AC/DoD
- [x] AC-06 manual settle after payout without ID
- [x] AC-08, AC-09, AC-11
- [x] Insufficient balance → error, advance stays open

### Где менять
- `capybara/tests/unit/`

### Out of scope
- Боевой transfer. Второй файл `story-acceptance-gate*` внутри task.

### Проверка
`cd capybara && npm test`. Gate story — PASS только после P3.
