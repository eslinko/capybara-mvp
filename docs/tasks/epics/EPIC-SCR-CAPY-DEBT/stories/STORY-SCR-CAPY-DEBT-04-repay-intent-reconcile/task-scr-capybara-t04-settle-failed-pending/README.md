## Task workspace — `task-scr-capybara-t04-settle-failed-pending`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-04 · t04  
**Scaffolded:** 2026-10-26T20:58:09Z  
**Closed:** 2026-10-26T21:04:23Z  
---

## Task: settle/failed/pending

### Цель
Confirmed settle once; pending блокирует конфликтующие ops.

### Code Facts
- `repay-settled` already reduces the remainder. `repay-pending` and `repay-failed` are zero-delta.
- The same `operation_id` or tx hash does not settle twice.
- Remainder 0 sets a summary handoff flag. It does not open the DEBT-05 dialog.
- Stay CommonJS.

### AC/DoD
- [x] Success receipt → settle once; idempotent `operation_id` / tx hash
- [x] Pending blocks conflicting ops
- [x] Remainder 0 is a summary handoff flag

### Где менять
- Debt action and the projection read

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
A second settle of the same receipt does not reduce the remainder again.
