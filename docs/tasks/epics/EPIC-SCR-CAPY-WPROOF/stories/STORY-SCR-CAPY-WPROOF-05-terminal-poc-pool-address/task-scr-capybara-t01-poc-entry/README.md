## Task workspace — `task-scr-capybara-t01-poc-entry`

- Story: [`../STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md`](../STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md)
- Prerequisite: WPROOF-02 mint Present · soft EDGE-05 dotenv

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000077-20261124-capy-wproof-05-terminal-poc-pool-address`  
**Skill declared:** cli-developer  
**Decision Ref:** backlog WPROOF-05 · `task-scr-capybara-t01-poc-entry`  
**Scaffolded:** 2026-11-24T08:37:41Z  
---

## Task: implement — POC entry

### Цель
Terminal POC entry: read `CAPY_POOL_ADDRESS` + mint secret + public base; `POST /sign/mint`; print sign URL for human MetaMask. Path lock (P1.3): `capybara/cli/wallet-address-proof-poc.js` + npm `wallet-proof-poc`. Do not invent AC.

### Code Facts
- Host mint Present (`POST /sign/mint`).
- POC CLI entry **Absent**.

### AC/DoD
- [x] Terminal POC Present per AC-W06 (entry + mint + URL print)

### Где менять
- `capybara/cli/wallet-address-proof-poc.js` (new)
- `capybara/package.json` script `wallet-proof-poc`

### Out of scope
- Headless MetaMask · callback/paste result · MCP.

### Проверка
`cd capybara && npm run wallet-proof-poc` (or node path) fails closed without env; mints when configured.
