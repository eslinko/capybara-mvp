## Task workspace — `task-scr-capybara-t02-path-ssot`

- Story: [`../STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md`](../STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md)
- Prerequisite: t01 loader call site

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000071-20261122-capy-edge-05-host-entry-dotenv-load`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-05 · `task-scr-capybara-t02-path-ssot`  
**Scaffolded:** 2026-11-22T12:59:24Z  
**P3 Done:** 2026-11-22T13:02:43Z  
---

## Task: implement — Path SSOT + no overwrite

### Цель
Reuse `CAPYBARA_DOTENV_PATH` + `dotenv` (same as CLI `packages/core/src/config/index.js`). Do **not** invent a second path SSOT. Do **not** overwrite keys already set in `process.env` (platform wins).

### Code Facts
- `CAPYBARA_DOTENV_PATH` Present in `packages/core/src/env-path.js`.
- `dotenv` Present via workspace / packages/core lock.

### AC/DoD
- [x] Loader uses `CAPYBARA_DOTENV_PATH`
- [x] Existing `process.env` keys are not overwritten by file values

### Где менять
- `capybara/host/start.js` (or host dotenv helper)
- import from `packages/core/src/env-path.js`

### Out of scope
- Copying uploader `loadEnvFromFile` parser · invent env names · startup diagnostics dump.

### Проверка
`cd capybara && npm test`
