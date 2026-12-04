## Task workspace — `task-scr-capybara-t03-no-payment-charge-row`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-04 · t03  
**Scaffolded:** 2026-10-26T20:58:09Z  
**Closed:** 2026-10-26T21:04:23Z  
---

## Task: No payment charge row

### Цель
Settle только в Debt journal; payment NDJSON без `type: charge` за debt.

### Code Facts
- `packages/core/src/daily-payments/` has no `operation_id`. Do not add one.
- Do not edit the payment writer. Stay CommonJS.

### AC/DoD
- [x] AC-24: action 3 unchanged; charge alone does not settle debt

### Где менять
- Debt journal write path only

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
After repay, the payment NDJSON has no new `type: charge` line. Action 3 still does not touch Debt.
