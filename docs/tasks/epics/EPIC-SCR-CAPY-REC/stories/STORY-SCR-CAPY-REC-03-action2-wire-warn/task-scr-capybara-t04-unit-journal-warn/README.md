## Task workspace — `task-scr-capybara-t04-unit-journal-warn`

- Story: [`../STORY-SCR-CAPY-REC-03-action2-wire-warn.md`](../STORY-SCR-CAPY-REC-03-action2-wire-warn.md)
- Prerequisite: t01, t02, t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000033-20261020-capy-rec-03-action2-wire-warn`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-03 · t04  
**Scaffolded:** 2026-10-20T11:52:10Z  
**Closed:** 2026-10-20T11:55:46Z  
---

## Task: Unit WARN

### Цель
Mock logger; source=journal.

### Interview lock
Q4=A. CommonJS. Do not rewrite the existing indexer and blockscan line expects.

### Code Facts
- `formatReconcileSourceLine` tests live in `tests/unit/polygonscan-indexer.test.js`. Add the journal expect there.
- Action coverage goes in `tests/unit/daily-payments.test.js`: mock router, `actualSource: 'journal'`, assert `queryTransfers` is not called, `logger.warn` received the journal line, and `confirmFn` is not called a second time for the journal.

### AC/DoD
- [x] Journal line is asserted
- [x] Journal action path does not call `queryTransfers`
- [x] `cd capybara && npm test` green

### Где менять
- `capybara/tests/unit/polygonscan-indexer.test.js`
- `capybara/tests/unit/daily-payments.test.js`

### Out of scope
- Docs polish (REC-04)
- Изменение daily rate / wallet selection

### Проверка
`cd capybara && npm test`
