## Task workspace — `task-scr-capybara-t05-story-acceptance-gate`

- Story: [`../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md`](../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md)
- Prerequisite: t01, t02, t03, t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000022-20261013-capy-tkn-05-journal-manual-tests`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-05 · t05  
**Scaffolded:** 2026-10-13T13:14:01Z  
**Closed:** 2026-10-13T13:20:53Z  
---

## Task: Story/epic acceptance gate

### Цель
Close the story gate after the suite is green. Check the epic journal/manual goal only when the AC pass. Record smoke notes for mock 51 then 52 with amount 1.

### Code Facts
- Gate file is `story-acceptance-gate-STORY-SCR-CAPY-TKN-05-journal-manual-tests.md` beside this story. Result is PENDING at scaffold.
- Epic goal 6 in `EPIC-SCR-CAPY-TKN.md` is still unchecked. Do not check it in this APPLY.
- CLI `router.initialize` calls `provider.getNetwork()`, so a live CLI mock spawn is not the unit proof. Smoke notes may cite the unit journal files.

### AC/DoD
- [x] epic goals checked; smoke notes for mock 51/52
- [x] Manual mock: 51 then (with token in env) 52 amount=1

### Где менять
- Story gate file
- Epic goal 6 checkbox (P3 only, after PASS)

### Out of scope
- Live gfl_reality CI
- Starting P4

### Проверка
`cd capybara && npm test` then `--verify --check-dates` before Done.
