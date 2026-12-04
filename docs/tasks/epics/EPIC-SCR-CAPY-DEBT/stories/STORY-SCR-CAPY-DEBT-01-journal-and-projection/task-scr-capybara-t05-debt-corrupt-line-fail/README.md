## Task workspace — `task-scr-capybara-t05-debt-corrupt-line-fail`

- Story: [`../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`](../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md)
- Prerequisite: t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000035-20261026-capy-debt-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-01 · t05  
**Scaffolded:** 2026-10-26T19:57:41Z  
**Closed:** 2026-10-26T20:08:14Z  
---

## Task: Corrupt-line fail

### Цель
Битые строки → ошибка, не silent skip при availability/repay.

### Code Facts
- `ndjsonLogReader.js` catches bad JSON and continues. Debt projection must not copy that skip.
- Arch decision 6. Stay CommonJS.

### AC/DoD
- [x] A corrupt line throws during projection
- [x] The line is not silently skipped

### Где менять
- `capybara/packages/core/src/debt/**` projection reader

### Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL

### Проверка
A fixture with one bad line rejects. Do not edit `ndjsonLogReader.js`.
