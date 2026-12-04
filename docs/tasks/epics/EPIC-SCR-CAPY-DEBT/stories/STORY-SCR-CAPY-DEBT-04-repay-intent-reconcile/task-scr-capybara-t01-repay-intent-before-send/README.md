## Task workspace — `task-scr-capybara-t01-repay-intent-before-send`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: DEBT-01 and DEBT-03 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-04 · t01  
**Scaffolded:** 2026-10-26T20:58:09Z  
**Closed:** 2026-10-26T21:04:23Z  
---

## Task: repay-intent before send

### Цель
Append intent + `operation_id` в child Debt NDJSON до transfer.

### Code Facts
- `debtWriter.js` already stores optional `operation_id`.
- `repay-intent` is a zero-delta type in `debtProjection.js`.
- Check the balance before the append. An insufficient balance writes nothing.
- Stay CommonJS.

### AC/DoD
- [x] Pre-send intent + `operation_id` в том же child Debt NDJSON

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`
- `capybara/packages/core/src/debt/debtWriter.js` only if the existing `operation_id` field is not enough

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
A confirmed repay writes `repay-intent` with `operation_id` before any transfer call.
