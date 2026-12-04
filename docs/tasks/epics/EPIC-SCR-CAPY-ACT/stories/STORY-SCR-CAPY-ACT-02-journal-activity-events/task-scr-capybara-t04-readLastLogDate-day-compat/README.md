## Task workspace — `task-scr-capybara-t04-readLastLogDate-day-compat`

- Story: [`../STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
- Prerequisite: t01–t03 (new types may appear in same files)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-09-28T14:00:07Z)  
**Wave:** `pkg-000009-20260928-capy-act-02-journal`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope 6 · AC readLastLogDate  
---

## Task: verify/fix — readLastLogDate day filter compat

### Цель
Совместимость: `day`/`payment`/`sweep`/`charge` и `readLastLogDate` (фильтр `day`) не ломаются при наличии новых типов в NDJSON.

### Факты из кода
1. `readLastLogDate` only considers `row.type === 'day'`: [`ndjsonLogReader.js`](../../../../../../../packages/core/src/daily-payments/ndjsonLogReader.js) ~L50–71.
2. DailyPaymentsAction uses `readLastLogDate` for CAPY-02 period start.
3. Existing types already coexist in same wallet files.

### AC/DoD
- [x] (P0) `readLastLogDate` / day filter unchanged for CAPY-02 semantics.
- [x] (P0) New event types do not alter last day date selection.
- [x] (P1) Regression unit or assertion in t05 suite.

### Где менять код
- Prefer no change if already safe; else harden reader filter docs/tests only
- `ndjsonLogReader.js` only if bug found

### Out of scope
- Changing day/payment schema; Action 4

### Проверка
```bash
cd capybara && npm test -- --grep 'readLastLogDate|day'
```
