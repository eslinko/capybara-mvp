## Task workspace — `task-scr-capybara-t01-entry-loader`

- Story: [`../STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md`](../STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md)
- Prerequisite: EDGE-01 auth keyMap / fail-closed Present · soft HOST-01 entry Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000071-20261122-capy-edge-05-host-entry-dotenv-load`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-05 · `task-scr-capybara-t01-entry-loader`  
**Scaffolded:** 2026-11-22T12:59:24Z  
**P3 Done:** 2026-11-22T13:02:43Z  
---

## Task: implement — Entry loader before `main()`

### Цель
`loadHostDotenv` (or equiv) on `require.main` path in `host/start.js` **before** `main()` / `resolveListenPort`. Do not invent AC.

### Code Facts
- `host/start.js`: `main(process.env)` only — no dotenv as-of scaffold.
- CLI dotenv Present via `CAPYBARA_DOTENV_PATH` (`packages/core/src/env-path.js`).

### AC/DoD
- [x] Entry calls loader before `main()` / `resolveListenPort`
- [x] Absent `.env` does not crash entry (silent skip)

### Где менять
- `capybara/host/start.js`
- optional helper under `capybara/host/` if extracted

### Out of scope
- EDGE-06 manual/`.env.example` · rewrite CLI config · invent env names · secret dump logs.

### Проверка
`cd capybara && npm test`
