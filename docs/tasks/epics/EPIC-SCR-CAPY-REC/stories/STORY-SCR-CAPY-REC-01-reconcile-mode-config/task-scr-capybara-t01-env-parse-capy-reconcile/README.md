## Task workspace — `task-scr-capybara-t01-env-parse-capy-reconcile`

- Story: [`../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md`](../STORY-SCR-CAPY-REC-01-reconcile-mode-config.md)
- Prerequisite: none

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000029-20261020-capy-rec-01-reconcile-mode-config`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-01 · t01  
**Scaffolded:** 2026-10-20T11:36:35Z  
**Closed:** 2026-10-20T11:39:35Z  
---

## Task: Env parse CAPY_RECONCILE

### Цель
`auto` default; allow journal|blockscan|indexer.

### Interview lock
Q0–Q3=A. CommonJS only. Do not add NDJSON read or WARN text.

### Code Facts
- `packages/core/src/config/build.js` has no `CAPY_RECONCILE`.
- `validateCapybaraEnv` already collects string errors and `loadAndValidateConfig` joins them.
- Absent or empty `CAPY_RECONCILE` means `auto`. Any other value than `auto`, `journal`, `blockscan`, `indexer` is a validation error that names `CAPY_RECONCILE`.

### AC/DoD
- [x] Invalid value → clear validation error
- [x] Allowed values are only `auto`, `journal`, `blockscan`, `indexer`

### Где менять
- `capybara/packages/core/src/config/build.js`

### Out of scope
- Логика чтения NDJSON (REC-02)
- Текст WARN (REC-03)

### Проверка
Unit in t05. `cd capybara && npm test` at P3.
