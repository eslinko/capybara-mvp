## Task workspace — `task-scr-capybara-t05-unit-tests-action51`

- Story: [`../STORY-SCR-CAPY-TKN-03-action51-deploy.md`](../STORY-SCR-CAPY-TKN-03-action51-deploy.md)
- Prerequisite: t01, t02, t03, t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000020-20261013-capy-tkn-03-action51-deploy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-03 · t05  
**Scaffolded:** 2026-10-13T12:33:09Z  
**Closed:** 2026-10-13T12:41:41Z  
---

## Task: Unit tests action 51

### Цель
Unit tests: mock path does not broadcast and returns `wouldDeploy: true`; factory call is mocked; missing artifact and missing deployer are clear errors. `npm test` stays green. Manual mock smoke is recorded on the story gate at P3, not in this scaffold.

### Code Facts
- Tests live in `capybara/tests/unit/` (mocha/chai). Suite after TKN-02: 161 passing.
- `capybara/tests/unit/contract-ops.test.js` already covers the shared helpers. Action 51 tests are new.

### AC/DoD
- [x] Unit: mock path; factory call mocked
- [x] mock + error paths (missing artifact, missing deployer)
- [x] Unit green; manual mock smoke `CAPYBARA_ACTION=51 CAPY_MODE=mock …`

### Где менять
- `capybara/tests/unit/` (new action 51 test file)
- Story gate stays PENDING until P3 live verify

### Out of scope
- Action 52 mint
- Auto-edit `.env`
- HTML mint

### Проверка
`cd capybara && npm test`
