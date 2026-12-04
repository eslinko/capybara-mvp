## Task workspace — `task-scr-capybara-t03-wire-client-reconcile`

- Story: [`../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md`](../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000024-20261014-capy-evm-02-indexer-chainid-align`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-02 · t03  
**Scaffolded:** 2026-10-14T12:39:39Z  
**Closed:** 2026-10-14T12:44:29Z  
---

## Task: Wire client + reconcile

### Цель
Передать `chainId` из config в `PolygonscanClient` / `fetchTransferEvents`.

### Interview lock
Q3 = A. Q2 = A: не строить новый blockscan; не слать чужой chainid. CommonJS.

### Code Facts
- `reconcileEngine.js` L175–L179 passes `polygonscanChainId` into `new PolygonscanClient`.
- `DailyPaymentsAction.js` L191 passes `config.polygonscanChainId`.

### AC/DoD
- [x] Передать `chainId` из config в `PolygonscanClient` / `fetchTransferEvents`
- [x] На неподдерживаемом Etherscan chain → ошибка indexer → fallback blockscan (поведение EVM-03), не silent wrong-network data

### Где менять
- `capybara/packages/core/src/daily-payments/reconcileEngine.js`
- caller that supplies `polygonscanChainId` (`DailyPaymentsAction.js`) only so the value is `config.chainId`

### Out of scope
- Blockscout/L2Scan driver (Q2 ≠ C)
- Новый fallback blockscan (это EVM-03)

### Проверка
Production path passes CAPY chain id into the client.
