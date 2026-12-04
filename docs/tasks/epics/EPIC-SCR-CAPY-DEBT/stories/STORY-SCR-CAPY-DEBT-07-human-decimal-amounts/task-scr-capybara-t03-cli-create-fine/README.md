## Task workspace — `task-scr-capybara-t03-cli-create-fine`

- Story: [`../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`](../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- Prerequisite: t01 and t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-07 · t03  
**Scaffolded:** 2026-10-28T11:09:37Z
**Closed:** 2026-10-28T11:19:34Z  
---

## Task: create and fine parse human amounts

### Цель
create и fine принимают человеческую сумму, показывают её в TTY и пишут в журнал raw плюс `amount_unit: "token_raw"`.

### Code Facts
- Create and fine currently require `CAPYBARA_DEBT_AMOUNT must be a positive integer string`.
- The preview stays human. The stored amount is the raw integer string.
- Do not change the charge journal.

### AC/DoD
- [x] create and fine accept `5.555` when decimals allow it
- [x] New events carry `amount_unit: "token_raw"`

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`

### Out of scope
- repay transfer. Legacy file migration.

### Проверка
A create of `5.555` writes the raw string and does not write a float.
