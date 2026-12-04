## Task workspace — `task-scr-capybara-t03-gfl-deploy-address-log`

- Story: [`../STORY-SCR-CAPY-TKN-03-action51-deploy.md`](../STORY-SCR-CAPY-TKN-03-action51-deploy.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000020-20261013-capy-tkn-03-action51-deploy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-03 · t03  
**Scaffolded:** 2026-10-13T12:33:09Z  
**Closed:** 2026-10-13T12:41:41Z  
---

## Task: gfl_reality deploy + address logging

### Цель
In `gfl_reality`, `ContractFactory(abi, bytecode, wallet).deploy()` then `waitForDeployment`. Log the contract address. Instruction string includes `CAPY_TOKEN_ADDRESS`. Do not write `.env`.

### Code Facts
- Artifact ABI + bytecode come from `loadCapybaraTokenArtifact`. Wallet from `getDeployerWallet(router)`.
- `ethers` is already required by `capybara/packages/core/src/CapyToken.js`. Use `ethers.ContractFactory`. No `require("hardhat")`.
- Optional symbol/decimals read after deploy is allowed by the story and is not a separate AC.
- `appendTypedLedgerEntry` exists in `capybara/packages/core/src/daily-payments/ndjsonLogWriter.js`. A `token_deployed` stub-hook shape may live here; the flush helper stays TKN-05.

### AC/DoD
- [x] address logged; instruction string includes `CAPY_TOKEN_ADDRESS`
- [x] `CAPYBARA_ACTION=51` gfl_reality (manual/smoke): deploy returns contract address; logs contain copy-to-`CAPY_TOKEN_ADDRESS` instruction
- [x] Uses Hardhat artifact JSON (no hre)

### Где менять
- `capybara/packages/core/src/actions/DeployCapybaraTokenAction.js`

### Out of scope
- writing .env file
- Action 52 mint

### Проверка
`cd capybara && npm test` (factory mocked at t05). Live chain deploy is manual smoke, not the unit suite.
