## Task workspace — `task-scr-capybara-t04-cli-forgive-repay-reconcile`

- Story: [`../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`](../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- Prerequisite: t02 and t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-07 · t04  
**Scaffolded:** 2026-10-28T11:09:37Z
**Closed:** 2026-10-28T11:19:34Z  
---

## Task: forgive, repay, and reconcile use raw

### Цель
forgive, repay и reconcile считают долю и баланс в raw. repay передаёт в `CapyToken.transfer` raw bigint.

### Code Facts
- `repay` currently sends the portion bigint from `resolveDebtPortion` without `parseAmountHuman`.
- `CapyToken.transfer` expects raw units.
- Percent stays 1–100 with floor on the raw remainder.
- Mock repay must not send a live transfer.

### AC/DoD
- [x] repay `5.555` transfers raw = `parseUnits("5.555", decimals)`
- [x] forgive and reconcile stay consistent in raw

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`

### Out of scope
- Changing `CapyToken` mock-gate behavior. Payment NDJSON.

### Проверка
A mock repay of `5.555` asserts the raw amount and does not call a live RPC.
