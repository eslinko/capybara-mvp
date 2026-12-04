## Task workspace — `task-scr-capybara-t04-unit-journal-tests`

- Story: [`../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md`](../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000022-20261013-capy-tkn-05-journal-manual-tests`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-05 · t04  
**Scaffolded:** 2026-10-13T13:14:01Z  
**Closed:** 2026-10-13T13:20:53Z  
---

## Task: Unit/journal tests + full suite

### Цель
Unit tests assert that mock action 51 writes `token_deployed` and mock action 52 writes `token_minted`. `npm test` stays green, including actions 0–4.

### Code Facts
- Tests live in `capybara/tests/unit/` (mocha/chai). Suite after TKN-04: 178 passing (`action51-deploy.test.js`, `action52-mint.test.js`).
- Those tests assert `result.journal.type` only. They do not read an NDJSON file.
- Live `gfl_reality` CI is out of scope. A reality write is a mocked `appendTypedLedgerEntry` call, not a chain broadcast.

### AC/DoD
- [x] npm test green; journal assertions
- [x] `cd capybara && npm test` green
- [x] Actions 0–4 regression OK

### Где менять
- `capybara/tests/unit/` (journal assertions for mock 51/52)

### Out of scope
- Live gfl_reality CI
- Deprecating HTML mint

### Проверка
`cd capybara && npm test`
