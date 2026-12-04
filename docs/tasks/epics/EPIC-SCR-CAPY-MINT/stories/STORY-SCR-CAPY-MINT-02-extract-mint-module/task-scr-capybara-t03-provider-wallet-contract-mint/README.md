## Task workspace — `task-scr-capybara-t03-provider-wallet-contract-mint`

- Story: [`../STORY-SCR-CAPY-MINT-02-extract-mint-module.md`](../STORY-SCR-CAPY-MINT-02-extract-mint-module.md)
- Prerequisite: t01, t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000013-20261012-capy-mint-02-extract`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-02 · t03  
**Scaffolded:** 2026-10-12T10:15:39Z  
**Closed:** 2026-10-12T10:18:04Z  
---

## Task: implement — provider, wallet, Contract.mint, wait

### Цель
Реальная доэммиссия по адресу из config.

### AC/DoD
- [x] (P0) `JsonRpcProvider(POLYGON_RPC_URL)`
- [x] (P0) `Wallet(pk, provider)`
- [x] (P0) `Contract(CAPY_TOKEN_ADDRESS, MINT_ABI, wallet)`
- [x] (P0) `parseUnits(…, TOKEN_DECIMALS)` + `mint` + optional `gasPrice` gwei
- [x] (P0) `await tx.wait()`; возврат `{ hash, receipt }` или эквивалент
- [x] (P0) Нет `.deploy(`

### Где менять
- `capybara/scripts/capybara-mint.js`

### Out of scope
- deploy bytecode; FamilyToken

### Проверка
```bash
rg -n '\\.deploy\\(|\\.mint\\(' capybara/scripts/capybara-mint.js
```
