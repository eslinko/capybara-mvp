## Task workspace — `task-scr-capybara-t04-gfl-mint-receipt-log`

- Story: [`../STORY-SCR-CAPY-TKN-04-action52-mint.md`](../STORY-SCR-CAPY-TKN-04-action52-mint.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000021-20261013-capy-tkn-04-action52-mint`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-04 · t04  
**Scaffolded:** 2026-10-13T12:54:47Z  
**Closed:** 2026-10-13T13:02:53Z  
---

## Task: gfl mint + receipt log

### Цель
In `gfl_reality`, TTY confirm, then `contract.mint(to, amountWei)`, wait, and log the tx hash. If `owner()` is readable and is not the deployer wallet, throw a clear error. Journal shape `token_minted` may sit on the result; the NDJSON writer stays TKN-05.

### Code Facts
- `confirmGflReality` throws `TTY_REQUIRED` when `gfl_reality` and the session is not a TTY.
- Deployer wallet is `getDeployerWallet(router)` (PK already normalized).
- `appendTypedLedgerEntry` exists. No `token_minted` type is written yet.

### AC/DoD
- [x] reality: mint tx (smoke)
- [x] tx hash in logs; TTY confirm

### Где менять
- `capybara/packages/core/src/actions/MintCapybaraTokenAction.js`
- `capybara/packages/core/src/actions/index.js` (`_warnGflRealityBeforeWrite` before action 52)

### Out of scope
- Changing Solidity mint rules
- Deploy (51)

### Проверка
`cd capybara && npm test` (mint call mocked at t05). Live chain mint is manual smoke, not the unit suite.
