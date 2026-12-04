## Task workspace — `task-scr-capybara-t06-optional-client-rename`

- Story: [`../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`](../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
- Prerequisite: t01–t05
- Optional: AC does not require this task

---
**Приоритет:** P2  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-03 · t06  
**Scaffolded:** 2026-10-14T13:22:23Z  
**Closed:** 2026-10-14T13:25:36Z  
---

## Task: Optional client rename

### Цель
Не обязательно для AC; если делаем — обновить requires/tests.

### Interview lock
Skip the rename when aliases and neutral messages already land. If renamed, stay CommonJS and update every require. Do not add `SCANNER_DRIVER`.

### Code Facts
- Class file: `packages/core/src/indexer/PolygonscanClient.js`.
- Required from `reconcileEngine.js`.

### AC/DoD
- [x] Не обязательно для AC; если делаем — обновить requires/tests
- [x] If skipped: record that aliases + neutral WARN already satisfy the story AC

### Где менять
- `capybara/packages/core/src/indexer/PolygonscanClient.js` only if the rename is chosen

### Out of scope
- Blockscout adapter
- A rename that leaves broken requires

### Проверка
If renamed: `cd capybara && npm test`. If skipped: note in the task acceptance file.
