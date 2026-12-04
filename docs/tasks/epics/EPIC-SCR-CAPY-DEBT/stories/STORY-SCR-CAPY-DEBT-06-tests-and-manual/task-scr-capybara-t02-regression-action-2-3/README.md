## Task workspace — `task-scr-capybara-t02-regression-action-2-3`

- Story: [`../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`](../STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000040-20261026-capy-debt-06-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog DEBT-06 · t02  
**Scaffolded:** 2026-10-26T21:40:41Z  
**Closed:** 2026-10-27T07:21:32Z  
---

## Task: Action 2 and action 3 stay unchanged

### Цель
Зафиксировать, что action 2 и action 3 ведут себя как прежде. Charge не закрывает Debt.

### Code Facts
- `tests/unit/debt-repay.test.js` already has an AC-24 case for the payment sentinel and `ChargeToPoolAction`.
- No `executeAction(2)` match in `tests/unit`.
- Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [ ] AC-24: Existing action 3 и выплаты работают как прежде и автоматически не изменяют Debt
- [ ] Action 2 behavior stays unchanged

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Changing action 2 or action 3 product behavior

### Проверка
A charge still does not append a Debt settle row. Action 2 assertions do not require a live transfer.
