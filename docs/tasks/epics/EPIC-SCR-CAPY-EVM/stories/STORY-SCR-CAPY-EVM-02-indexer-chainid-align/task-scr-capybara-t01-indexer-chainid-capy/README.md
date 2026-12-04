## Task workspace — `task-scr-capybara-t01-indexer-chainid-capy`

- Story: [`../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md`](../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md)
- Prerequisite: EVM-01 Done on disk

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000024-20261014-capy-evm-02-indexer-chainid-align`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-02 · t01  
**Scaffolded:** 2026-10-14T12:39:39Z  
**Closed:** 2026-10-14T12:44:29Z  
---

## Task: Indexer chainId = CAPY

### Цель
`resolve*` возвращает `Number(CAPY_CHAIN_ID)`; убрать fallback 137 при живом CAPY.

### Interview lock
Q3 = A. Indexer chainid всегда = `CAPY_CHAIN_ID`. Без override-ключа. CommonJS.

### Code Facts
- `resolvePolygonscanChainId` (`packages/core/src/config/build.js` L40–L46) reads `POLYGONSCAN_CHAIN_ID` and falls back to 137.
- `buildConfigFromEnv` already sets `chainId` from `CAPY_CHAIN_ID`.

### AC/DoD
- [x] `resolve*` возвращает `Number(CAPY_CHAIN_ID)`; убрать fallback 137 при живом CAPY
- [x] Indexer chainId === `CAPY_CHAIN_ID` без отдельного override

### Где менять
- `capybara/packages/core/src/config/build.js`

### Out of scope
- Rename env keys (EVM-03)
- Blockscout/L2Scan driver

### Проверка
Unit cases in t05. `cd capybara && npm test`.
