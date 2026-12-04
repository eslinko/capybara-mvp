## Task workspace — `task-scr-capybara-t04-drop-silent-default-137`

- Story: [`../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md`](../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000024-20261014-capy-evm-02-indexer-chainid-align`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-02 · t04  
**Scaffolded:** 2026-10-14T12:39:39Z  
**Closed:** 2026-10-14T12:44:29Z  
---

## Task: Drop silent DEFAULT 137

### Цель
В клиенте default только если опция явно не передана в unit-изоляции; production path всегда передаёт CAPY.

### Interview lock
Q3 = A. Hardcoded 137 не побеждает при multi-EVM `.env`. CommonJS.

### Code Facts
- `PolygonscanClient` (`packages/core/src/indexer/PolygonscanClient.js` L4, L38) uses `options.chainId ?? DEFAULT_CHAIN_ID` (137).
- Query param is `chainid` (L58).
- `tests/unit/polygonscan-indexer.test.js` expects omitted option → `DEFAULT_CHAIN_ID`.

### AC/DoD
- [x] В клиенте default только если опция явно не передана в unit-изоляции; production path всегда передаёт CAPY
- [x] Hardcoded 137 не побеждает при multi-EVM `.env`

### Где менять
- `capybara/packages/core/src/indexer/PolygonscanClient.js`

### Out of scope
- Neutral WARN тексты (EVM-03 / Q5=A)

### Проверка
When `chainId` is passed, it is not replaced by 137.
