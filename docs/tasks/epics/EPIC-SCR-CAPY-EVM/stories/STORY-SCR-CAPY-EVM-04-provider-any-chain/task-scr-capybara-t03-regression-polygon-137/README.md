## Task workspace — `task-scr-capybara-t03-regression-polygon-137`

- Story: [`../STORY-SCR-CAPY-EVM-04-provider-any-chain.md`](../STORY-SCR-CAPY-EVM-04-provider-any-chain.md)
- Prerequisite: t02 non-137 assertion exists

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000026-20261014-capy-evm-04-provider-any-chain`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-04 · t03  
**Scaffolded:** 2026-10-14T13:51:07Z  
**Closed:** 2026-10-14T13:56:37Z  
---

## Task: Regression Polygon 137

### Цель
Сохранить поведение shouldUseFallback / manager construct.

### Interview lock
Q7 ⊆ A. Chain 137 may still construct `RpcProviderManager`. Do not add a DogeOS host. CommonJS.

### Code Facts
- `ProviderFactory.js` L30–L36 constructs `RpcProviderManager` only when `expectedChainId === 137`, then calls `shouldUseFallback()`.
- `RpcProviderManager.shouldUseFallback` (`RpcProviderManager.js` L122–L123) returns `this.chainId === 137`.
- Existing `provider.test.js` never sets `CAPY_CHAIN_ID` to 137.

### AC/DoD
- [x] Regression: 137 path всё ещё может включать RpcProviderManager
- [x] Нет новых hardcoded DogeOS RPC в RpcProviderManager

### Где менять
- `capybara/tests/unit/provider.test.js`
- `RpcProviderManager.js` only if a bug blocks the regression. Default is read-only.

### Out of scope
- Смена retry semantics Polygon
- Multi-RPC fallback матрица для каждой L2

### Проверка
`cd capybara && npm test`
