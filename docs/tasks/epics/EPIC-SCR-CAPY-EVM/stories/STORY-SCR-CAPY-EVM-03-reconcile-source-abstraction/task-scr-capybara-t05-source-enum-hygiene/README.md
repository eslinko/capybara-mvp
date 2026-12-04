## Task workspace — `task-scr-capybara-t05-source-enum-hygiene`

- Story: [`../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`](../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
- Prerequisite: t03, t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-03 · t05  
**Scaffolded:** 2026-10-14T13:22:23Z  
**Closed:** 2026-10-14T13:25:36Z  
---

## Task: Source enum hygiene

### Цель
`'indexer'|'blockscan'` (или миграция тестов со `'polygonscan'`).

### Interview lock
Prefer `'indexer'|'blockscan'`. Do not add a third label. Update old string asserts. CommonJS tests.

### Code Facts
- Success path returns `source: 'polygonscan'` (`reconcileEngine.js` L92).
- `formatReconcileSourceLine` switches on `'polygonscan'`.

### AC/DoD
- [x] `'indexer'|'blockscan'` (или миграция тестов со `'polygonscan'`)
- [x] Unit: resolve aliases + formatReconcileSourceLine; старые строковые asserts обновлены
- [x] `cd capybara && npm test`

### Где менять
- `capybara/packages/core/src/daily-payments/reconcileEngine.js`
- `capybara/packages/core/src/actions/DailyPaymentsAction.js`
- `capybara/tests/unit/polygonscan-indexer.test.js` and daily-payments / env-config tests

### Out of scope
- Live DogeOS action 2 (EVM-06)

### Проверка
`cd capybara && npm test`
