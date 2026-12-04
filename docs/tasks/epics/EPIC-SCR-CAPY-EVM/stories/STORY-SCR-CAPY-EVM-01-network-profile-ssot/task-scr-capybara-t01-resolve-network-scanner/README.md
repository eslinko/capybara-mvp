## Task workspace — `task-scr-capybara-t01-resolve-network-scanner`

- Story: [`../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md`](../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md)
- Prerequisite: Interview Q1 = A (locked)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000023-20261014-capy-evm-01-network-profile-ssot`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-01 · t01  
**Scaffolded:** 2026-10-14T11:57:27Z  
**Closed:** 2026-10-14T12:12:25Z  
---

## Task: `resolveNetworkScanner`

### Цель
Trim; empty→null; только `http:`/`https:`; иначе ошибка валидации.

### Interview lock
Q1 = A. `NETWORK_SCANNER` = human explorer base URL. API сканера сюда не класть. CommonJS (`build.js` stays `require` / `module.exports`).

### Code Facts
- `buildConfigFromEnv` (`packages/core/src/config/build.js`) does not read `NETWORK_SCANNER`.
- RPC `normalizeRpcUrl` prepends `https://` for host-only values. Scanner URL must not reuse that: empty → `null`; only `http:` / `https:`.

### AC/DoD
- [x] Trim; empty→null; только `http:`/`https:`; иначе ошибка валидации
- [x] `NETWORK_SCANNER` читается config’ом → non-null при валидном URL

### Где менять
- `capybara/packages/core/src/config/build.js`

### Out of scope
- Fast indexer / `SCANNER_API_*` (EVM-02/03)
- HTML mint (Q6 = A)
- Обязательные кликабельные ссылки в DailyPayments

### Проверка
Unit cases land in t05. Full suite: `cd capybara && npm test`.
