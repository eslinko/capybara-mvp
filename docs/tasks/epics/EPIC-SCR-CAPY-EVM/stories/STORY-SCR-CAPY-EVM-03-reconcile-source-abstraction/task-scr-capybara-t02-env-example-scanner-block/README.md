## Task workspace — `task-scr-capybara-t02-env-example-scanner-block`

- Story: [`../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`](../STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-03 · t02  
**Scaffolded:** 2026-10-14T13:22:23Z  
**Closed:** 2026-10-14T13:25:36Z  
---

## Task: `.env.example` scanner block

### Цель
Документировать SCANNER_API_* и deprecated POLYGONSCAN_*.

### Interview lock
Q4 = A. No secrets. Do not present `POLYGONSCAN_*` as the only names.

### Code Facts
- `capybara/.env.example` still documents `POLYGONSCAN_API_KEY` / `POLYGONSCAN_API_BASE`. `POLYGONSCAN_CHAIN_ID` is already marked ignored (EVM-02).

### AC/DoD
- [x] Документировать SCANNER_API_* и deprecated POLYGONSCAN_*

### Где менять
- `capybara/.env.example`

### Out of scope
- HTML mint
- Секреты в git

### Проверка
Example review at gate.
