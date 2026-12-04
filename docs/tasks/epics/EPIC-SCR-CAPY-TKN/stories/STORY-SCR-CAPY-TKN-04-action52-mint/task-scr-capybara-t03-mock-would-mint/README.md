## Task workspace — `task-scr-capybara-t03-mock-would-mint`

- Story: [`../STORY-SCR-CAPY-TKN-04-action52-mint.md`](../STORY-SCR-CAPY-TKN-04-action52-mint.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000021-20261013-capy-tkn-04-action52-mint`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-04 · t03  
**Scaffolded:** 2026-10-13T12:54:47Z  
**Closed:** 2026-10-13T13:02:53Z  
---

## Task: Mock would-mint

### Цель
When `CAPY_MODE=mock`, log `[MOCK] would mint <amount> to <to>` and do not send a transaction.

### Code Facts
- `CapyToken.transfer` already logs `[MOCK] would transfer` and does not send when mode is not `gfl_reality` (`capybara/packages/core/src/CapyToken.js`). Mint is a separate call. `CapyToken` has no `mint` method.
- Prefer artifact ABI from `loadCapybaraTokenArtifact` plus `ethers.Contract` at `CAPY_TOKEN_ADDRESS`. Do not `require("hardhat")`.

### AC/DoD
- [x] mock: no on-chain mint
- [x] no broadcast

### Где менять
- `capybara/packages/core/src/actions/MintCapybaraTokenAction.js`

### Out of scope
- Browser mint UI
- Deploy (51)

### Проверка
`cd capybara && npm test` (full suite at t05).
