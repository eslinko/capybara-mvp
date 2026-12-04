## Task workspace — `task-scr-capybara-t04-architecture-indexer`

- Story: [`../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`](../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md)
- Prerequisite: EVM-02 and EVM-03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000027-20261014-capy-evm-05-docs-switch-runbook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-05 · t04  
**Scaffolded:** 2026-10-14T14:13:00Z  
**Closed:** 2026-10-14T14:20:07Z  
---

## Task: ARCHITECTURE indexer

### Цель
Optional Etherscan; CAPY_CHAIN_ID; blockscan fallback.

### Interview lock
Q2/Q3/Q5. Indexer is optional. Chain id follows `CAPY_CHAIN_ID`. Do not say the indexer is always `chainid=137` only. Do not turn the 137 retry row into a multi-L2 matrix.

### Code Facts
- `ARCHITECTURE.md` L170 says the fast path is `api.etherscan.io/v2/api?chainid=137` and falls back to block-scan.
- L168 already limits retry/switch to chain 137. Leave that row.

### AC/DoD
- [x] ARCHITECTURE согласован с Q2/Q3/Q5
- [x] indexer optional; chainId from CAPY; blockscan fallback; не «всегда chainid=137 only»

### Где менять
- `capybara/docs/ARCHITECTURE.md`

### Out of scope
- Runtime code
- Multi-RPC fallback матрица для каждой L2

### Проверка
Read the indexer row. It does not claim chain id 137 is the only indexer chain.
