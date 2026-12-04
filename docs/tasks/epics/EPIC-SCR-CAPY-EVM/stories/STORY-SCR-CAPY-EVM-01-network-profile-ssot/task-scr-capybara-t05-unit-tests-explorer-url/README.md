## Task workspace — `task-scr-capybara-t05-unit-tests-explorer-url`

- Story: [`../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md`](../STORY-SCR-CAPY-EVM-01-network-profile-ssot.md)
- Prerequisite: t01–t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000023-20261014-capy-evm-01-network-profile-ssot`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-01 · t05  
**Scaffolded:** 2026-10-14T11:57:27Z  
**Closed:** 2026-10-14T12:12:25Z  
---

## Task: Unit tests explorer URL

### Цель
present / absent / invalid / alias-only.

### Interview lock
Q1 = A. Assert the human explorer field only. Do not assert scanner API keys in that field. CommonJS tests (`require`), same as `env-config.test.js`.

### Code Facts
- `tests/unit/env-config.test.js` covers RPC and `POLYGONSCAN_API_KEY`. No explorer-URL cases.
- Story unit line: present / absent / invalid protocol.

### AC/DoD
- [x] present / absent / invalid / alias-only
- [x] `env-config` tests green + новые кейсы
- [x] Unit asserts explorer field
- [x] `cd capybara && npm test`

### Где менять
- `capybara/tests/unit/env-config.test.js`

### Out of scope
- Fast indexer / `SCANNER_API_*` (EVM-02/03)
- Live chain

### Проверка
`cd capybara && npm test`
