## Task workspace — `task-scr-capybara-t11-pending-exit-distinct`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t09

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done (P6 2026-10-26T21:18:39Z)  
**Wave:** `run_mode=capydebt04_audit_followup` · pkg-000038 unchanged  
**Skill declared:** javascript-pro  
**Decision Ref:** audit GAP-CAPYDEBT04-L1  
**Scaffolded:** 2026-10-26T21:11:56Z  
---

## Task: Pending-reconcile exit is distinct

### Цель
Отдельный код ошибки и ненулевой exit для ожидания сверки. Он не равен exit отмены и не равен exit подтверждённого сбоя.

### Code Facts
- Success returns and the process exits 0.
- `ECANCEL` exits 2 in `cli/capybara.js`.
- A receipt that is not status 1 throws `EDEBT_VALIDATION`. A timeout is rethrown from the same catch. Both become process exit 1.
- Stay CommonJS. Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [x] GAP-CAPYDEBT04-L1: pending-reconcile has its own error code
- [x] That exit is non-zero, not 2, and not the confirmed-failure exit

### Где менять
- `capybara/cli/capybara.js`
- `capybara/packages/core/src/actions/DebtLedgerAction.js`
- `capybara/tests/unit/debt-repay.test.js`

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
Cancel stays exit 2. Confirmed failure stays exit 1. Pending-reconcile uses a third non-zero exit.
