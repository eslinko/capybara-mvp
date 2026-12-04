## Task workspace — `task-scr-capybara-t02-deprecate-polygonscan-chain-id`

- Story: [`../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md`](../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000024-20261014-capy-evm-02-indexer-chainid-align`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-02 · t02  
**Scaffolded:** 2026-10-14T12:39:39Z  
**Closed:** 2026-10-14T12:44:29Z  
---

## Task: Deprecate independent POLYGONSCAN_CHAIN_ID

### Цель
Не использовать как SSOT (Q3=A); comment/deprecate → полное имя в EVM-03.

### Interview lock
Q3 = A. Не читать `POLYGONSCAN_CHAIN_ID` как независимый source. Полный rename — EVM-03.

### Code Facts
- `resolvePolygonscanChainId` uses `env.POLYGONSCAN_CHAIN_ID` before the 137 default.
- `.env.example` still comments `# POLYGONSCAN_CHAIN_ID=137`.

### AC/DoD
- [x] Не использовать как SSOT (Q3=A); comment/deprecate → полное имя в EVM-03
- [x] Indexer chainId === `CAPY_CHAIN_ID` без отдельного override

### Где менять
- `capybara/packages/core/src/config/build.js`
- comment only in `capybara/.env.example` if the key is still presented as live SSOT

### Out of scope
- Rename env keys (EVM-03 / Q4=A)
- Neutral WARN тексты (EVM-03 / Q5=A)

### Проверка
A set `POLYGONSCAN_CHAIN_ID` must not change the indexer chain away from `CAPY_CHAIN_ID`.
