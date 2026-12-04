## Task workspace — `task-scr-capybara-t02-deployer-wallet-helper`

- Story: [`../STORY-SCR-CAPY-TKN-02-contract-ops-shared.md`](../STORY-SCR-CAPY-TKN-02-contract-ops-shared.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000019-20261013-capy-tkn-02-contract-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-02 · t02  
**Scaffolded:** 2026-10-13T11:41:27Z  
**Closed:** 2026-10-13T12:19:50Z  
---

## Task: Deployer wallet helper

### Цель
`getDeployerWallet(router)` from config deployer + provider (`CAPY_RPC_URL`). `Wallet(normalize(DEPLOYER_PRIVATE_KEY), provider)`. Address matches `DEPLOYER_ADDRESS` or warn/mismatch error.

### Code Facts
- `capybara/packages/core/src/config/build.js` `buildDeployer` (L241–L250) returns `{ address, privateKey: normalizePrivateKey(...) }` or `null`. `buildConfigFromEnv` sets `deployer` (L270) and `rpc.url` from `CAPY_RPC_URL` (L263–L265).
- `capybara/packages/core/src/CapybaraRouter.js` sets `this.provider` via `createCapybaraProvider`.
- Wallet pattern: `capybara/packages/core/src/CapyToken.js` L137 `new ethers.Wallet(walletInfo.privateKey, this.provider)`.

### AC/DoD
- [x] Deployer wallet from `DEPLOYER_*` + `CAPY_RPC_URL`
- [x] Wallet(normalize(DEPLOYER_PRIVATE_KEY), provider); address matches DEPLOYER_ADDRESS or warn/mismatch error

### Где менять
- `capybara/packages/core/src/contract-ops/` (same module as t01)

### Out of scope
- Full deploy/mint execute bodies (TKN-03/04)

### Проверка
`cd capybara && npm test` (full suite at t04).
