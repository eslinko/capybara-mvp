## Task workspace — `task-scr-capybara-t04-smoke-journal-duration`

- Story: [`../STORY-SCR-CAPY-REC-04-tests-and-manual.md`](../STORY-SCR-CAPY-REC-04-tests-and-manual.md)
- Prerequisite: REC-03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000034-20261020-capy-rec-04-tests-and-manual`  
**Skill declared:** test-master  
**Decision Ref:** backlog REC-04 · t04  
**Scaffolded:** 2026-10-20T12:00:44Z  
**Closed:** 2026-10-20T12:03:34Z  
---

## Task: Smoke note for journal duration

### Цель
Journal mode duration vs blockscan. Execute-time note only.

### Interview lock
Q0 LOCKED. Do not run a live `gfl_reality` blockscan.

### Code Facts
- Run action 2 with `CAPY_MODE=mock` and journal source (no scanner key). Record that it returns in seconds.
- Write the note in this task folder. Do not edit or commit `.env`. Do not print keys, RPC hosts, or addresses.

### AC/DoD
- [x] Smoke note records a seconds-scale journal run
- [x] No live DogeOS blockscan
- [x] No secrets in the note

### Где менять
- this task folder (smoke note)

### Out of scope
- Live CI against DogeOS
- Implementing Blockscout driver

### Проверка
The note states the duration. `npm test` stays the suite gate in t01.
