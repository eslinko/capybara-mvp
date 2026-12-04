## Task workspace — `task-scr-capybara-t03-p1-prompt-51-52`

- Story: [`../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md`](../STORY-SCR-CAPY-TKN-05-journal-manual-tests.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000022-20261013-capy-tkn-05-journal-manual-tests`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-05 · t03  
**Scaffolded:** 2026-10-13T13:14:01Z  
**Closed:** 2026-10-13T13:20:53Z  
---

## Task: P1 prompt refresh (0–4 and 51/52)

### Цель
The P1 system text in USER-MANUAL lists actions 0–4 and 51/52. It still forbids inventing actions.

### Code Facts
- P1 block says «действия 0–4» (`docs/manuals/USER-MANUAL.md` L93).
- A later rule says «Только env и действия 0–4 из мануала. Не выдумывай CLI.» (L133).
- Do not drop the forbid-inventing rule. Extend the allowed set; do not add actions beyond 0–4 and 51/52.

### AC/DoD
- [x] P1 text lists actions including 51/52
- [x] system text mentions contract actions; still forbids inventing actions

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md` (P1 system prompt only)

### Out of scope
- New CLI actions
- Deprecating HTML mint

### Проверка
Read the P1 block. Full `npm test` at t04.
