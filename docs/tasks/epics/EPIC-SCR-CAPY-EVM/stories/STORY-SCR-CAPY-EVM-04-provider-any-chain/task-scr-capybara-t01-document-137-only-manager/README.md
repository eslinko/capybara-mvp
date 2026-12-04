## Task workspace — `task-scr-capybara-t01-document-137-only-manager`

- Story: [`../STORY-SCR-CAPY-EVM-04-provider-any-chain.md`](../STORY-SCR-CAPY-EVM-04-provider-any-chain.md)
- Prerequisite: none (story Depends —)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000026-20261014-capy-evm-04-provider-any-chain`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-04 · t01  
**Scaffolded:** 2026-10-14T13:51:07Z  
**Closed:** 2026-10-14T13:56:37Z  
---

## Task: Document 137-only manager

### Цель
Comment в `createCapybaraProvider`: non-137 = JsonRpc only.

### Interview lock
Q7 ⊆ A. RpcProviderManager только при `chainId === 137`. Не добавлять public RPC-лист DogeOS. CommonJS.

### Code Facts
- `createCapybaraProvider` (`packages/core/src/ProviderFactory.js` L23–L36) starts with `JsonRpcProvider` and `rpcManager = null`. The manager is constructed only when `expectedChainId === 137`. No comment states that non-137 stays JsonRpc-only.
- `RpcProviderManager.js` endpoint list is Polygon hosts. No DogeOS host. Read-only unless a bug blocks the comment.

### AC/DoD
- [x] Comment/contract в ProviderFactory
- [x] Нет новых hardcoded DogeOS RPC в RpcProviderManager

### Где менять
- `capybara/packages/core/src/ProviderFactory.js` (comment only)

### Out of scope
- Multi-RPC fallback матрица для каждой L2
- Adding hosts to `RpcProviderManager`

### Проверка
Read the comment next to the `chainId === 137` branch.
