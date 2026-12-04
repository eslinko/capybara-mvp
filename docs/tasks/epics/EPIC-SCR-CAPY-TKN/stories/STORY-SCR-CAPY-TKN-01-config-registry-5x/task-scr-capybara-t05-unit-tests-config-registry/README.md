## Task workspace — `task-scr-capybara-t05-unit-tests-config-registry`

- Story: [`../STORY-SCR-CAPY-TKN-01-config-registry-5x.md`](../STORY-SCR-CAPY-TKN-01-config-registry-5x.md)
- Prerequisite: t01–t04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000018-20261013-capy-tkn-01-registry`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-01 · t05 · story gate  
**Scaffolded:** 2026-10-13T11:02:37Z  
**Closed:** 2026-10-13T11:13:26Z  
---

## Task: Unit tests config/registry

### Цель
New/updated tests green; baseline npm test not regressed. Story gate stays the close artifact.

### Code Facts
- Extend `capybara/tests/unit/config-exit.test.js`, `env-config.test.js`, `router.test.js`.
- `router.test.js` currently expects `getAvailableActions()` === `[0, 1, 2, 3, 4]`.
- Gate Result PASS. `cd capybara && npm test` → 153 passing.

### AC/DoD
- [x] config optional token for 51
- [x] bare 5 error
- [x] deployer normalize
- [x] `cd capybara && npm test` green (actions 0–4 still require token)
- [x] manual note: `CAPYBARA_ACTION=5` exits with hint 51|52

### Где менять
- `capybara/tests/unit/config-exit.test.js`
- `capybara/tests/unit/env-config.test.js`
- `capybara/tests/unit/router.test.js`

### Out of scope
- Journal types (TKN-05)

### Проверка
`cd capybara && npm test`
