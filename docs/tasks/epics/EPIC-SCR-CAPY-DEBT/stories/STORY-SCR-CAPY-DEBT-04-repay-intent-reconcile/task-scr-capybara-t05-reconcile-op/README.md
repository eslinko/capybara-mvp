## Task workspace — `task-scr-capybara-t05-reconcile-op`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-04 · t05  
**Scaffolded:** 2026-10-26T20:58:09Z  
**Closed:** 2026-10-26T21:04:23Z  
---

## Task: reconcile op

### Цель
Доводит исходный `operation_id`/tx; без нового transfer.

### Code Facts
- Add `reconcile` to `LEDGER_OPS`. Do not remove the existing ops.
- The env key that names the original operation id is chosen at P3. Do not freeze it in this README.
- Stay CommonJS.

### AC/DoD
- [x] `reconcile` finishes the original tx once
- [x] AC-20, AC-21

### Где менять
- `DebtLedgerAction.js`

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
Reconcile of a known receipt settles once and does not call transfer again.
