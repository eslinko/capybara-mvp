## Task workspace — `task-scr-capybara-t01-env-table-refresh`

- Story: [`../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`](../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md)
- Prerequisite: EVM-01..03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000027-20261014-capy-evm-05-docs-switch-runbook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-05 · t01  
**Scaffolded:** 2026-10-14T14:13:00Z  
**Closed:** 2026-10-14T14:20:07Z  
---

## Task: Env table refresh

### Цель
USER-MANUAL: NETWORK_SCANNER, SCANNER_API_*, aliases, multi-EVM RPC/chain.

### Interview lock
Q1=A and Q4=A. No secrets. Docs only.

### Code Facts
- `USER-MANUAL.md` L50–L51 still treats RPC as Polygon and `CAPY_CHAIN_ID` as `137`.
- L62 lists only `POLYGONSCAN_API_KEY`.
- `.env.example` already documents `NETWORK_SCANNER`, `SCANNER_API_*`, and `POLYGONSCAN_*` aliases. Sync the example only if the manual and the example disagree.

### AC/DoD
- [x] SCANNER_API_* + POLYGONSCAN_* aliases описаны
- [x] Нет секретов / private keys в доках

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`
- `capybara/.env.example` only if it disagrees after the manual edit

### Out of scope
- Runtime code
- Полный EN-перевод мануала

### Проверка
Read the env table. No private key and no live RPC host with a key.
