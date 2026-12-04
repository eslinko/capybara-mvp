## Task workspace — `task-scr-capybara-t02-resolve-amount-to`

- Story: [`../STORY-SCR-CAPY-TKN-04-action52-mint.md`](../STORY-SCR-CAPY-TKN-04-action52-mint.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000021-20261013-capy-tkn-04-action52-mint`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-04 · t02  
**Scaffolded:** 2026-10-13T12:54:47Z  
**Closed:** 2026-10-13T13:02:53Z  
---

## Task: Resolve amount / to

### Цель
`CAPYBARA_AMOUNT` is required (human). Empty amount is a clear error. `CAPYBARA_TO` is optional and defaults to `DEPLOYER_ADDRESS`. Parse human→wei with decimals 8. Invalid address is an error.

### Code Facts
- `parseAmountHuman(amountHuman, decimals)` is in `capybara/packages/core/src/charge-pool/splitAllocation.js` L113.
- Story decimals are 8. Do not use the 18 fallback in `ActivityPayoutAction.js`.
- Action 3 already errors on empty `CAPYBARA_AMOUNT` with a charge-specific message. Action 52 needs its own clear error.
- `CAPYBARA_TO` today is the daily-payments period end, not a mint recipient.

### AC/DoD
- [x] 52 without `CAPYBARA_AMOUNT` → actionable error
- [x] 52 without `CAPYBARA_TO` mints to `DEPLOYER_ADDRESS`
- [x] human→wei; default to deployer; invalid address error

### Где менять
- `capybara/packages/core/src/actions/MintCapybaraTokenAction.js`

### Out of scope
- Deploy (51)
- Changing Solidity

### Проверка
`cd capybara && npm test` (full suite at t05).
