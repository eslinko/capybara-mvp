## Task workspace — `task-scr-capybara-t03-fail-closed-unknown-origin`

- Story: [`../STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md`](../STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md)
- Prerequisite: t01 soft

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T13:23:08Z  
**Wave:** `pkg-000095-20261127-capy-edge-11-connector-cors-auth`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-11 · `task-scr-capybara-t03-fail-closed-unknown-origin`  
**Scaffolded:** 2026-11-27T13:19:47Z  
---

## Task: implement — Fail-closed unknown Origin

### Цель
Fail-closed unknown Origin (no `*`).

### AC/DoD
- [x] AC-EDGE-11-03: Unknown Origin fail-closed (no wildcard invent)

### Evidence
- Unknown Origin → no `Access-Control-Allow-Origin` · `*` never emitted
