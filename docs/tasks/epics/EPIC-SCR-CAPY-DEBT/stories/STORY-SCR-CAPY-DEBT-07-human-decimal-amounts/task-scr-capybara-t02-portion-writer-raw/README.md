## Task workspace — `task-scr-capybara-t02-portion-writer-raw`

- Story: [`../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`](../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-07 · t02  
**Scaffolded:** 2026-10-28T11:09:37Z
**Closed:** 2026-10-28T11:19:34Z  
---

## Task: Portion, writer, and availability stay raw

### Цель
`resolveDebtPortion`, запись журнала и проверка доступности сравнивают raw bigint. Человеческая строка остаётся на границе CLI.

### Code Facts
- `debtPortion.js` currently accepts only a positive integer string.
- Percent stays an integer 1–100. Floor is `remainder_raw × p / 100`.
- Journal amount fields are integer strings of raw.
- CommonJS only.

### AC/DoD
- [x] create / fine / forgive / percent / all consistent in raw
- [x] Percent floor uses the raw remainder

### Где менять
- `capybara/packages/core/src/debt/debtPortion.js`
- `capybara/packages/core/src/debt/debtWriter.js`
- `capybara/packages/core/src/debt/debtAvailability.js`

### Out of scope
- CLI prompts. Live journal migration.

### Проверка
A percent of a raw remainder does not pass through `Number`.
