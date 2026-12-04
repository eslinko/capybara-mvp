## Task workspace — `task-scr-capybara-t04-preserve-indexer-blockscan`

- Story: [`../STORY-SCR-CAPY-REC-02-journal-actual-engine.md`](../STORY-SCR-CAPY-REC-02-journal-actual-engine.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000030-20261020-capy-rec-02-journal-actual-engine`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-02 · t04  
**Scaffolded:** 2026-10-20T11:45:31Z  
**Closed:** 2026-10-20T11:47:54Z  
---

## Task: Preserve indexer and blockscan

### Цель
Существующие tests green.

### Interview lock
Indexer+key and forced blockscan stay on the current path. Do not retune the key check inside `fetchTransferEvents`.

### Code Facts
- Callers that omit `actualSource` are `tests/unit/daily-payments.test.js` and `tests/unit/polygonscan-indexer.test.js`.
- Omitted, `'indexer'`, and `'blockscan'` keep the current `fetchTransferEvents` body. Do not change those tests' expected sources.

### AC/DoD
- [x] Indexer+key path unchanged
- [x] Forced blockscan path unchanged
- [x] Existing reconcile tests stay green without edited expectations

### Где менять
- `capybara/packages/core/src/daily-payments/reconcileEngine.js` (branch only; default path stays)

### Out of scope
- Action 2 WARN copy (REC-03)
- USER-MANUAL (REC-04)

### Проверка
`cd capybara && npm test` at P3.
