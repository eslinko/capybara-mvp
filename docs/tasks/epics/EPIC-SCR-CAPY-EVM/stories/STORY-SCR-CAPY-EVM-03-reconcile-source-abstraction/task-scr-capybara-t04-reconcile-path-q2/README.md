## Task workspace — `task-scr-capybara-t04-reconcile-path-q2`

- Story: [`../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`](../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-03 · t04  
**Scaffolded:** 2026-10-14T13:22:23Z  
**Closed:** 2026-10-14T13:25:36Z  
---

## Task: Reconcile path Q2=A

### Цель
No key → blockscan; key → try indexer; error → fallback; без Blockscout.

### Interview lock
Q2 = A. Etherscan-compatible client only when key and base are set and the call succeeds. No `SCANNER_DRIVER`. No Blockscout/L2Scan adapter.

### Code Facts
- `reconcileEngine.js` L84–L116 already tries the client when `hasApiKey()` and falls back to blockscan on throw or missing key.
- Success source today is `'polygonscan'`.

### AC/DoD
- [x] No key → blockscan; key → try indexer; error → fallback; без Blockscout
- [x] Fallback blockscan при no key / indexer error

### Где менять
- `capybara/packages/core/src/daily-payments/reconcileEngine.js`
- `capybara/packages/core/src/actions/DailyPaymentsAction.js` (pass resolved key/base)

### Out of scope
- Blockscout/L2Scan driver (Q2≠C)
- Pluggable `SCANNER_DRIVER` (Q2≠D)
- Обязательный fast API на DogeOS

### Проверка
Unit: no key and indexer error both end on blockscan.
