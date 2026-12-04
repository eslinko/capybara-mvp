## Task workspace — `task-scr-capybara-t09-reconcile-reads-receipt`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: DEBT-04 Done. Gap follow-up only. `run_mode=capydebt04_audit_followup`

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done (P6 2026-10-26T21:17:08Z)  
**Wave:** `run_mode=capydebt04_audit_followup` · pkg-000038 unchanged  
**Skill declared:** javascript-pro  
**Decision Ref:** audit GAP-CAPYDEBT04-H1  
**Scaffolded:** 2026-10-26T21:11:56Z  
---

## Task: Reconcile reads the original receipt

### Цель
Перед `repay-settled` прочитать receipt исходного hash. Без status успеха остаток не уменьшать. Revert закрывать как `repay-failed`.

### Code Facts
- `DebtLedgerAction.js` `reconcile` settles when `tx_hash` is a non-empty string. It does not read a receipt.
- The `catch` after `sendTransfer` can write `repay-pending` with a hash and without status 1.
- Stay CommonJS. Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [x] GAP-CAPYDEBT04-H1: receipt status 1 settles once
- [x] A revert writes `repay-failed` and does not change the remainder
- [x] Reconcile does not send a second transfer

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`
- `capybara/tests/unit/debt-repay.test.js`

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
A pending hash with receipt status 1 settles once. Status not 1 becomes `repay-failed` and the remainder stays put.
