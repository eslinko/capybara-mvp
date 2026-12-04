## Task workspace — `task-scr-capybara-t07-sweep-action1-journal-retrofit`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: t02 (typed writer `sweep`)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Ретрофит action 1; Story AC #9  
---

## Task: implement — sweep action 1 journal retrofit (`type:'sweep'`)

### Цель
После успешного sweep в [`SweepToParentAction.js`](../../../../../../../lib/capybara/actions/SweepToParentAction.js) писать `type:'sweep'` в единый журнал (mock/prod как CAPY-04).

### Почему это важно
Action 1 сейчас не пишет в журнал; unified history требует ретрофита sweep.

### Факты из кода
1. No logger call in SweepToParentAction (verified backlog).
2. Typed writer: t02.
3. `readLastLogDate` ignores non-`day` types: [`ndjsonLogReader.js:70`](../../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L70).

### Gap / Проблема
Sweep transfers не попадают в NDJSON journal.

### AC/DoD
- [ ] (P0) Successful sweep (mock + gfl_reality) appends `type:'sweep'` row (Story AC #9).
- [ ] (P0) `readLastLogDate` unchanged for CAPY-02 period resolve (Story AC #9).
- [ ] (P1) Mock sweep → mock channel only (Story AC #7 compat).

### Где менять код
- `scripts/lib/capybara/actions/SweepToParentAction.js`
- `scripts/tests/unit/capybara/charge-to-pool.test.js` or `sweep-action.test.js` (sweep journal)

### Out of scope
- Charge logic (t05/t06)
- Changing sweep transfer semantics (CAPY-01)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json --grep 'sweep.*journal'
```
