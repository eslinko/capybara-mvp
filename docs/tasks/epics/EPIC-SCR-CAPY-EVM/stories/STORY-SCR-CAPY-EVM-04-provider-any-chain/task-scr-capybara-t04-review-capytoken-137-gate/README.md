## Task workspace — `task-scr-capybara-t04-review-capytoken-137-gate`

- Story: [`../STORY-SCR-CAPY-EVM-04-provider-any-chain.md`](../STORY-SCR-CAPY-EVM-04-provider-any-chain.md)
- Prerequisite: none (review). Do not change Polygon retry semantics.

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000026-20261014-capy-evm-04-provider-any-chain`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-04 · t04  
**Scaffolded:** 2026-10-14T13:51:07Z  
**Closed:** 2026-10-14T13:56:37Z  
---

## Task: Review CapyToken 137 gate

### Цель
Document retry-only-on-137 или trivial generalize; без silent break.

### Interview lock
Q7 ⊆ A. Вне scope: смена retry semantics Polygon. Prefer a comment that states the gate. CommonJS.

### Code Facts
- `CapyToken._usesRpcRetry` (`packages/core/src/CapyToken.js` L40–L41) is `Boolean(this.rpcManager && Number(this.chainId) === 137)`.
- When the gate is false, `_withRpcRetry` (L51–L52) calls `fn()` directly and does not enter `executeWithRateLimitRetry`.

### AC/DoD
- [x] Review `CapyToken` gate `chainId === 137`: document или минимально обобщить без регрессии Polygon retry
- [x] No silent change to the 137 retry path

### Где менять
- `capybara/packages/core/src/CapyToken.js` (comment, unless a one-line note cannot state the contract)

### Out of scope
- Смена retry semantics Polygon
- ProviderFactory tests (t02, t03)

### Проверка
Read `_usesRpcRetry`. Polygon retry still runs only when `rpcManager` is set and `chainId === 137`.
