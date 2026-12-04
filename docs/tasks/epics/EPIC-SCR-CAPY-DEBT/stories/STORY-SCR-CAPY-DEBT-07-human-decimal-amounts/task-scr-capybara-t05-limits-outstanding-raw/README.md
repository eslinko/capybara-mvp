## Task workspace — `task-scr-capybara-t05-limits-outstanding-raw`

- Story: [`../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`](../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-07 · t05  
**Scaffolded:** 2026-10-28T11:09:37Z
**Closed:** 2026-10-28T11:19:34Z  
---

## Task: Outstanding limit loads as raw

### Цель
`max_outstanding` остаётся человеческой суммой в JSON-примере и становится raw при загрузке.

### Code Facts
- The example file is `capybara/config/debt-limits.example.json`.
- Availability compares the outstanding remainder, which will be raw after t02.
- Do not rewrite payment limits.

### AC/DoD
- [x] A human `max_outstanding` in the example is compared as raw
- [x] The JSON example itself stays a human amount

### Где менять
- `capybara/packages/core/src/debt/debtLimits.js`
- `capybara/config/debt-limits.example.json`

### Out of scope
- Env names for sanctions. Live journals.

### Проверка
Loading the example does not compare a human cap to a raw remainder.
