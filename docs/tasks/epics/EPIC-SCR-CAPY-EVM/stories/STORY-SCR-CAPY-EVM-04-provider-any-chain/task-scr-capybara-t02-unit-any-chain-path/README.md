## Task workspace — `task-scr-capybara-t02-unit-any-chain-path`

- Story: [`../STORY-SCR-CAPY-EVM-04-provider-any-chain.md`](../STORY-SCR-CAPY-EVM-04-provider-any-chain.md)
- Prerequisite: t01 comment is the contract this test locks

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000026-20261014-capy-evm-04-provider-any-chain`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-04 · t02  
**Scaffolded:** 2026-10-14T13:51:07Z  
**Closed:** 2026-10-14T13:56:37Z  
---

## Task: Unit any-chain path

### Цель
Mock provider; chainId 31337/6281971 → rpcManager null.

### Interview lock
Q7 ⊆ A. Non-137 uses `JsonRpcProvider` + `CAPY_RPC_URL`. Keep the mismatch WARN. CommonJS.

### Code Facts
- `tests/unit/provider.test.js` stubs `JsonRpcProvider`, `getNetwork`, and `getBlockNumber`. The fixture uses `CAPY_CHAIN_ID: '999'`. It does not assert `rpcManager === null` and does not use 31337 or 6281971.
- Mismatch WARN already exists in `ProviderFactory.js` L45–L48. Do not remove it.

### AC/DoD
- [x] Test: non-137 → `rpcManager === null`
- [x] Unit с mock `getNetwork` / `getBlockNumber` для chainId ≠ 137 (31337 and 6281971)

### Где менять
- `capybara/tests/unit/provider.test.js` (extend)

### Out of scope
- Polygon 137 regression (t03)
- Changing retry semantics

### Проверка
`cd capybara && npm test`
