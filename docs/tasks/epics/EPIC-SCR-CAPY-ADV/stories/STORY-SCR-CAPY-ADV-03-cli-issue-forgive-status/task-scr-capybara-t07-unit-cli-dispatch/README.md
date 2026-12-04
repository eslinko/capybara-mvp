## Task workspace — `task-scr-capybara-t07-unit-cli-dispatch`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-01 Done, ADV-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-03 · t07  
**Scaffolded:** 2026-11-10T15:12:58Z  
---

## Task: Unit/CLI dispatch

### Цель
Офлайн и mock-проверки маршрута action 7: issue, forgive, summary, show. Журналы Debt не меняются. Боевых транзакций нет.

### Code Facts
- Прогон: `cd capybara && npm test`.
- Файл gate лежит в папке истории, не внутри t07.

### AC/DoD
- [x] Action 7 routes; invalid sub-op → clear error
- [x] AC-01, AC-07, AC-08 (forgive path), AC-10, AC-11 (Debt untouched)
- [x] AC-09 mock issue/forgive: no live tx; prod advance journal untouched

### Где менять
- `capybara/tests/unit/`

### Out of scope
- Mock settle. Боевой transfer. Второй gate-файл в папке задачи.

### Проверка
Три строки AC истории закрываются тестами. Prod advance journal и Debt journals в фикстурах не пишутся.
