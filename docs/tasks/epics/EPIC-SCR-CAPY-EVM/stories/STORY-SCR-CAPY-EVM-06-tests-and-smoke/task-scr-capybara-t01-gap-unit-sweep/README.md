## Task workspace — `task-scr-capybara-t01-gap-unit-sweep`

- Story: [`../STORY-SCR-CAPY-EVM-06-tests-and-smoke.md`](../STORY-SCR-CAPY-EVM-06-tests-and-smoke.md)
- Prerequisite: EVM-01..04 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000028-20261014-capy-evm-06-tests-and-smoke`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-06 · t01  
**Scaffolded:** 2026-10-14T14:38:12Z  
**Closed:** 2026-10-14T14:47:37Z  
---

## Task: Gap unit sweep

### Цель
Добить тесты EVM-01..04 если не зелёные/неполные.

### Interview lock
Q2=A and Q5=A stay in the existing unit text. Do not add a DogeOS public RPC host. CommonJS only.

### Code Facts
- Last recorded `cd capybara && npm test` is 193 passing at EVM-04 P3 `2026-10-14T13:56:37Z`. EVM-05 did not re-run the suite.
- `tests/unit/env-config.test.js` covers `NETWORK_SCANNER`, the `SCANNER` alias, `CAPY_CHAIN_ID=6281971`, and `SCANNER_API_KEY` winning over `POLYGONSCAN_API_KEY`.
- `tests/unit/polygonscan-indexer.test.js` expects `chainid=6281971` and a no-key WARN matching `Indexer API key не задан`.
- `tests/unit/provider.test.js` expects `rpcManager` null for `31337` and `6281971`.
- Add a unit only when one of those named holes is missing. Do not rename `polygonscan-indexer.test.js`.

### AC/DoD
- [x] `cd capybara && npm test` green после EVM-01..04

### Где менять
- `capybara/tests/unit/env-config.test.js`
- `capybara/tests/unit/polygonscan-indexer.test.js`
- `capybara/tests/unit/provider.test.js`
- only if a listed hole is open

### Out of scope
- CI против публичного DogeOS RPC
- Бенч скорости blockscan
- Smoke verification file

### Проверка
`cd capybara && npm test`
