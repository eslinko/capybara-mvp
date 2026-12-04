## Task workspace — `task-scr-capybara-t02-polygon-regression-suite`

- Story: [`../STORY-SCR-CAPY-EVM-06-tests-and-smoke.md`](../STORY-SCR-CAPY-EVM-06-tests-and-smoke.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000028-20261014-capy-evm-06-tests-and-smoke`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-06 · t02  
**Scaffolded:** 2026-10-14T14:38:12Z  
**Closed:** 2026-10-14T14:47:37Z  
---

## Task: Polygon regression suite

### Цель
chain 137 + mock indexer path не сломан.

### Interview lock
Polygon 137 still uses the etherscan mock path. Do not widen the 137 retry gate. Do not add a DogeOS host to `RpcProviderManager`.

### Code Facts
- `tests/unit/polygonscan-indexer.test.js` has `defaults to Etherscan V2 base URL and chainid=137` and a query URL that includes `chainid=137`.
- `tests/unit/provider.test.js` expects chain `137` to construct `RpcProviderManager`, with `shouldUseFallback() === true`, and endpoints that do not match `/dogeos|6281971/i`.
- Extend a case only if that 137 + mock path is missing. Do not rewrite the suite.

### AC/DoD
- [x] Polygon path unit regression (137 + etherscan mock)

### Где менять
- `capybara/tests/unit/polygonscan-indexer.test.js`
- `capybara/tests/unit/provider.test.js`
- only if the 137 mock path is absent

### Out of scope
- Live Polygon RPC
- Renaming `PolygonscanClient`

### Проверка
`cd capybara && npm test`
