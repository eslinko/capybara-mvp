## Task workspace — `task-scr-capybara-t03-neutral-warn-source-line`

- Story: [`../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`](../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-03 · t03  
**Scaffolded:** 2026-10-14T13:22:23Z  
**Closed:** 2026-10-14T13:25:36Z  
---

## Task: Neutral WARN / source line

### Цель
Обновить RU strings + тесты под Q5=A.

### Interview lock
Q5 = A. Example: «Indexer API key не задан — сверка через полный скан RPC (медленно)». Do not require the brand «Polygonscan». Live DogeOS run is EVM-06.

### Code Facts
- `formatReconcileSourceLine` (`DailyPaymentsAction.js` L56–L63) returns a line that names `POLYGONSCAN_API_KEY`.
- `reconcileEngine.js` L98 and L106 use the same brand in WARN.

### AC/DoD
- [x] Обновить RU strings + тесты под Q5=A
- [x] WARN на DogeOS не требует именно «Polygonscan»

### Где менять
- `capybara/packages/core/src/actions/DailyPaymentsAction.js`
- `capybara/packages/core/src/daily-payments/reconcileEngine.js`
- tests that assert the old string

### Out of scope
- Neutral WARN is this task; do not add a Blockscout driver

### Проверка
Unit asserts on `formatReconcileSourceLine`.
