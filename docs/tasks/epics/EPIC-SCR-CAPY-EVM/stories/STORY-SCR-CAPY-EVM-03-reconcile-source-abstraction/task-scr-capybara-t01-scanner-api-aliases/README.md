## Task workspace — `task-scr-capybara-t01-scanner-api-aliases`

- Story: [`../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`](../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
- Prerequisite: EVM-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-03 · t01  
**Scaffolded:** 2026-10-14T13:22:23Z  
**Closed:** 2026-10-14T13:25:36Z  
---

## Task: `SCANNER_API_*` + aliases

### Цель
Resolve KEY/BASE: новые имена first, иначе `POLYGONSCAN_*`.

### Interview lock
Q4 = A. `SCANNER_API_KEY` / `SCANNER_API_BASE` first. `POLYGONSCAN_API_KEY` and `POLYGONSCAN_API_BASE` still read. Chain stays `CAPY_CHAIN_ID`. CommonJS.

### Code Facts
- `resolvePolygonscanApiKey` (`packages/core/src/config/build.js`) reads only `POLYGONSCAN_API_KEY`.
- `buildConfigFromEnv` sets `polygonscanApiKey` and `polygonscanApiBase`.

### AC/DoD
- [x] Resolve KEY/BASE: новые имена first, иначе `POLYGONSCAN_*`
- [x] `POLYGONSCAN_API_KEY` всё ещё работает (alias)

### Где менять
- `capybara/packages/core/src/config/build.js`

### Out of scope
- Pluggable `SCANNER_DRIVER`
- Rename of `POLYGONSCAN_CHAIN_ID` beyond the EVM-02 ignore

### Проверка
Unit alias cases in t05. `cd capybara && npm test`.
