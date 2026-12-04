## Task workspace — `task-scr-capybara-t05-journal-activity-unit-tests`

- Story: [`../STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
- Prerequisite: t01–t04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T14:00:07Z)  
**Wave:** `pkg-000009-20260928-capy-act-02-journal`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope 7 · unit AC  
---

## Task: test — journal activity unit suite

### Цель
Unit tests: commit pair same `submission_id`; amount=0 single `activity_validated`; rollback → 0 lines; day filter/readLastLogDate unchanged.

### Факты из кода
1. Mocha under `capybara/tests/unit/` (`npm test`).
2. Charge/daily tests exist as neighbors for patterns.
3. Temp logDir recommended (do not pollute prod journal fixtures).

### AC/DoD
- [x] (P0) Pair share `submission_id` — green.
- [x] (P0) amount=0 → one validation line — green.
- [x] (P0) rollback → 0 new lines — green.
- [x] (P0) readLastLogDate day filter — green.
- [x] (P0) `cd capybara && npm test` no baseline regression.

### Где менять код
- `capybara/tests/unit/` (e.g. `journal-activity.test.js`)

### Out of scope
- Story gate (t06); Action 4 E2E

### Проверка
```bash
cd capybara && npm test
```
