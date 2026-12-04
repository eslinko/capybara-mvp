## Task workspace — `task-scr-capybara-t01-gap-unit-sweep`

- Story: [`../STORY-SCR-CAPY-REC-04-tests-and-manual.md`](../STORY-SCR-CAPY-REC-04-tests-and-manual.md)
- Prerequisite: REC-03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000034-20261020-capy-rec-04-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog REC-04 · t01  
**Scaffolded:** 2026-10-20T12:00:44Z  
**Closed:** 2026-10-20T12:03:34Z  
---

## Task: Gap unit sweep

### Цель
Добить REC-01..03. Do not add a duplicate suite.

### Interview lock
Q0–Q5=A. CommonJS only. Do not edit `reconcileEngine.js`.

### Code Facts
- Already green: `env-config.test.js` (mode × key), `journal-actual.test.js` (gap, overlap, no `queryTransfers`), `daily-payments.test.js` (journal WARN once, one pay confirm), `polygonscan-indexer.test.js` (indexer, indexer-error, no-key, journal line).
- `actualSource === 'blockscan'` still enters `fetchTransferEvents`. A key still selects the indexer. Do not add a blockscan short-circuit.

### AC/DoD
- [x] No new duplicate tests when the named holes are already covered
- [x] `cd capybara && npm test` green
- [x] `reconcileEngine.js` unchanged

### Где менять
- `capybara/tests/unit/**` only if a named hole has no test

### Out of scope
- Live CI against DogeOS
- Implementing Blockscout driver

### Проверка
`cd capybara && npm test`
