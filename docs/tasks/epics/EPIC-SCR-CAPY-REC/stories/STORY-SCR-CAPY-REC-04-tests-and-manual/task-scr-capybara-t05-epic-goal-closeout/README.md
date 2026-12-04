## Task workspace — `task-scr-capybara-t05-epic-goal-closeout`

- Story: [`../STORY-SCR-CAPY-REC-04-tests-and-manual.md`](../STORY-SCR-CAPY-REC-04-tests-and-manual.md)
- Prerequisite: t01, t02, t03, t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000034-20261020-capy-rec-04-tests-and-manual`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog REC-04 · t05  
**Scaffolded:** 2026-10-20T12:00:44Z  
**Closed:** 2026-10-20T12:03:34Z  
---

## Task: Epic goal closeout

### Цель
Чекбоксы EPIC. Check a goal only where the code already matches.

### Interview lock
Q2=A is the blockscan escape. The engine does not skip the indexer when a key is set and `actualSource` is `blockscan`.

### Code Facts
- Pipeline and backlog epic goals are all `[ ]`.
- Check: config policy, journal path without `queryTransfers`, indexer tests still green, journal WARN with no second TTY, manual plus unit suite.
- Leave `Blockscan доступен если Q2 это требует` `[ ]`. Write that fact in the acceptance note. Sync the same boxes in the backlog epic.

### AC/DoD
- [x] Matched goals are checked in both epic files
- [x] The blockscan-with-key goal stays open
- [x] The acceptance note states why

### Где менять
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-REC/EPIC-SCR-CAPY-REC.md`
- `capybara/docs/tasks/backlog-stories/capybara-rec/EPIC-SCR-CAPY-REC.md`

### Out of scope
- Live CI against DogeOS
- Implementing Blockscout driver

### Проверка
Doc review of the two epic files.
