## Task workspace — `task-scr-capybara-t02-export-journal-actual-helper`

- Story: [`../STORY-SCR-CAPY-REC-02-journal-actual-engine.md`](../STORY-SCR-CAPY-REC-02-journal-actual-engine.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000030-20261020-capy-rec-02-journal-actual-engine`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-02 · t02  
**Scaffolded:** 2026-10-20T11:45:31Z  
**Closed:** 2026-10-20T11:47:54Z  
---

## Task: Export journal actual helper

### Цель
Export from ndjsonLogReader или соседний module.

### Interview lock
Q0 LOCKED, Q5=A. CommonJS only.

### Code Facts
- `module.exports` in `ndjsonLogReader.js` lists path helpers, `readLastLogDate`, and `readExistingDayDates`. It does not export `actualByDayFromJournal`.
- Prefer that same module. Do not add a second reader. Read the prod file the same way `readLastLogDate` does. ENOENT → empty map.

### AC/DoD
- [x] `actualByDayFromJournal` is on `module.exports`
- [x] CommonJS `require` only
- [x] Missing prod file returns an empty map

### Где менять
- `capybara/packages/core/src/daily-payments/ndjsonLogReader.js`

### Out of scope
- Action 2 WARN copy (REC-03)
- USER-MANUAL (REC-04)

### Проверка
Unit in t05. `cd capybara && npm test` at P3.
