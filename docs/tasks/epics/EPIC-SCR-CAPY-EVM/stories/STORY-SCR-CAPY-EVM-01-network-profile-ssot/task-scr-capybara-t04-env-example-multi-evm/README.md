## Task workspace — `task-scr-capybara-t04-env-example-multi-evm`

- Story: [`../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md`](../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md)
- Prerequisite: none (docs). Q1 = A lock applies.

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000023-20261014-capy-evm-01-network-profile-ssot`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-01 · t04  
**Scaffolded:** 2026-10-14T11:57:27Z  
**Closed:** 2026-10-14T12:12:25Z  
---

## Task: `.env.example` multi-EVM

### Цель
RPC, CHAIN_ID, NETWORK_SCANNER; note deprecate SCANNER; без секретов.

### Interview lock
Q1 = A. Human explorer example without secrets: `https://dogeos-testnet.l2scan.co/`. Comment that API = `SCANNER_API_*` (EVM-03). Do not implement `SCANNER_API_*`.

### Code Facts
- `capybara/.env.example` Network block is Polygon-only (`CAPY_CHAIN_ID=137`). No `NETWORK_SCANNER`.
- Polygonscan API comments stay; EVM-03 owns reading `SCANNER_API_*`.

### AC/DoD
- [x] RPC, CHAIN_ID, NETWORK_SCANNER; note deprecate SCANNER; без секретов
- [x] `.env.example` не «только Polygon»
- [x] `SCANNER` не остаётся вторым независимым SSOT (alias или убран из example)

### Где менять
- `capybara/.env.example`

### Out of scope
- Fast indexer / `SCANNER_API_*` implementation (EVM-02/03)
- HTML mint (Q6 = A)
- Секреты в git

### Проверка
Example review at gate. No secrets.
