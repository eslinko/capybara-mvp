## Task workspace — `task-scr-capybara-t05-unit-non-137-url`

- Story: [`../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md`](../STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md)
- Prerequisite: t01–t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000024-20261014-capy-evm-02-indexer-chainid-align`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-02 · t05  
**Scaffolded:** 2026-10-14T12:39:39Z  
**Closed:** 2026-10-14T12:44:29Z  
---

## Task: Unit non-137 URL

### Цель
Mock fetch: `chainid=` equals fixture CAPY_CHAIN_ID.

### Interview lock
Q3 = A. Fixture `31337` или `6281971`. API key mock-present. CommonJS tests (`require`).

### Code Facts
- `tests/unit/polygonscan-indexer.test.js` covers the client.
- `tests/unit/env-config.test.js` covers config build.
- Scope: query URL contains the same `chainid` when the API key is mock-present.

### AC/DoD
- [x] Mock fetch: `chainid=` equals fixture CAPY_CHAIN_ID
- [x] Unit tests non-137
- [x] `cd capybara && npm test`

### Где менять
- `capybara/tests/unit/polygonscan-indexer.test.js`
- `capybara/tests/unit/env-config.test.js`

### Out of scope
- Live Etherscan call
- Blockscout driver

### Проверка
`cd capybara && npm test`
