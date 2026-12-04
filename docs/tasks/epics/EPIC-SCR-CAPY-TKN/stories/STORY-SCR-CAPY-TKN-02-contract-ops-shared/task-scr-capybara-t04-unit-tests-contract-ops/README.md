## Task workspace — `task-scr-capybara-t04-unit-tests-contract-ops`

- Story: [`../STORY-SCR-CAPY-TKN-02-contract-ops-shared.md`](../STORY-SCR-CAPY-TKN-02-contract-ops-shared.md)
- Prerequisite: t01, t02, t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000019-20261013-capy-tkn-02-contract-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-02 · t04  
**Scaffolded:** 2026-10-13T11:41:27Z  
**Closed:** 2026-10-13T12:19:50Z  
---

## Task: Unit tests shared helpers

### Цель
Unit tests for ContractOps: missing artifact → clear error; normalize key; mock branch returns would-* shape. `npm test` baseline stays green. Existing hardhat isolation grep still empty.

### Code Facts
- Tests live in `capybara/tests/unit/` (mocha/chai). Suite after TKN-01: 153 passing.
- `capybara/tests/unit/hardhat-isolation.test.js` L37–L46 greps `require('hardhat')` under `capybara/packages/core/src/`.
- Artifact JSON is absent, so the missing-file case is the current disk state.

### AC/DoD
- [x] missing artifact; normalize key; mock branch returns would-* shape
- [x] Unit tests for ContractOps green
- [x] `npm test` baseline OK

### Где менять
- `capybara/tests/unit/` (new ContractOps test file)
- Story gate stays PENDING until P3 live verify

### Out of scope
- Full deploy/mint execute bodies (TKN-03/04)
- Copying bytecode into git

### Проверка
`cd capybara && npm test`
