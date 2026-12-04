## Task workspace — `task-scr-capybara-t02-debt-action-op`

- Story: [`../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`](../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-03 · t02  
**Scaffolded:** 2026-10-26T20:41:37Z  
**Closed:** 2026-10-26T20:49:26Z  
---

## Task: DebtAction + CAPYBARA_DEBT_OP

### Цель
Enum ledger ops: create/forgive/set-due/fine/cancel-fine/summary/show (без repay/reconcile/sanctions).

### Code Facts
- No DebtAction file yet.
- Sub-op env name in this story is `CAPYBARA_DEBT_OP`. Other parameter names stay TBD at P3.
- Stay CommonJS under `packages/core/src/`.

### AC/DoD
- [x] Unknown/invalid sub-op → clear error
- [x] Ops are only create, forgive, set-due, fine, cancel-fine, summary, show

### Где менять
- New Debt action under `capybara/packages/core/src/`

### Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05)

### Проверка
Valid `CAPYBARA_DEBT_OP` selects the handler. An unknown value fails with a clear error.
