## Task workspace — `task-scr-capybara-t10-missing-hash-closes`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t09

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done (P6 2026-10-26T21:17:47Z)  
**Wave:** `run_mode=capydebt04_audit_followup` · pkg-000038 unchanged  
**Skill declared:** javascript-pro  
**Decision Ref:** audit GAP-CAPYDEBT04-M1  
**Scaffolded:** 2026-10-26T21:11:56Z  
---

## Task: Missing hash closes the repay

### Цель
Отсутствие hash закрывать строкой `repay-failed` без второго transfer, чтобы долг не оставался заблокированным.

### Code Facts
- `repay-intent` is written with no hash.
- If `sendTransfer` throws before `tx.hash`, the catch still writes `repay-pending` and `tx_hash` is omitted.
- `reconcile` then throws `has no tx hash to reconcile`. `openRepayOperations` keeps blocking other ops.
- Stay CommonJS. Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [x] GAP-CAPYDEBT04-M1: a missing hash becomes `repay-failed`
- [x] No second transfer
- [x] Forgive and a later repay are not blocked by that closed operation

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`
- `capybara/tests/unit/debt-repay.test.js`

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
After a throw before `tx.hash`, the journal has `repay-failed` and a new repay is not rejected for a pending operation.
