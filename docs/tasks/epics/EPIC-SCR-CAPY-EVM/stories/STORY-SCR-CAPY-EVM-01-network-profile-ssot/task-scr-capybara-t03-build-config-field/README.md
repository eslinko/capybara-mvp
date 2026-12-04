## Task workspace — `task-scr-capybara-t03-build-config-field`

- Story: [`../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md`](../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md)
- Prerequisite: t01, t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000023-20261014-capy-evm-01-network-profile-ssot`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-01 · t03  
**Scaffolded:** 2026-10-14T11:57:27Z  
**Closed:** 2026-10-14T12:12:25Z  
---

## Task: `buildConfigFromEnv` field

### Цель
Экспорт поля в config object; re-export если нужно.

### Interview lock
Q1 = A. Поле — одно из имён story: `networkScanner` или `explorerBaseUrl`. Третье имя не добавлять. API сканера сюда не класть. CommonJS.

### Code Facts
- `buildConfigFromEnv` (`packages/core/src/config/build.js`) returns `polygonscanApiKey`, `polygonscanApiBase`, `polygonscanChainId`, `rpc.url`, `chainId`. No explorer field.
- Module already uses `module.exports`. Re-export the resolver only if callers outside this file need it.

### AC/DoD
- [x] Экспорт поля в config object; re-export если нужно
- [x] `NETWORK_SCANNER` читается config’ом → non-null при валидном URL

### Где менять
- `capybara/packages/core/src/config/build.js`

### Out of scope
- Fast indexer / `SCANNER_API_*` (EVM-02/03)
- Обязательные кликабельные ссылки в DailyPayments (wiring → docs/EVM-05)

### Проверка
Unit asserts explorer field (t05).
