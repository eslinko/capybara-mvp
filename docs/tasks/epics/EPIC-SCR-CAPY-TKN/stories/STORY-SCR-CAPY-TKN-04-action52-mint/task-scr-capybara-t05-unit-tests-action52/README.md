## Task workspace — `task-scr-capybara-t05-unit-tests-action52`

- Story: [`../STORY-SCR-CAPY-TKN-04-action52-mint.md`](../STORY-SCR-CAPY-TKN-04-action52-mint.md)
- Prerequisite: t01, t02, t03, t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000021-20261013-capy-tkn-04-action52-mint`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-04 · t05  
**Scaffolded:** 2026-10-13T12:54:47Z  
**Closed:** 2026-10-13T13:02:53Z  
---

## Task: Unit tests action 52

### Цель
Unit tests: amount parse (decimals 8), default `to` is the deployer, empty amount errors, invalid address errors, mock path does not broadcast. `npm test` stays green. Mock smoke is recorded on the story gate at P3.

### Code Facts
- Tests live in `capybara/tests/unit/` (mocha/chai). Suite after TKN-03: 168 passing.
- `capybara/tests/unit/action51-deploy.test.js` is the deploy story. Action 52 tests are new.

### AC/DoD
- [x] Unit: amount parse; default to; mock path
- [x] defaults, validation, mock
- [x] Unit green; mock smoke `CAPYBARA_ACTION=52 CAPYBARA_AMOUNT=1 …`

### Где менять
- `capybara/tests/unit/` (new action 52 test file)
- Story gate stays PENDING until P3 live verify

### Out of scope
- Browser mint UI
- Deploy (51)
- Changing Solidity

### Проверка
`cd capybara && npm test`
