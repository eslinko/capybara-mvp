## Task workspace — `task-scr-capybara-t05-unit-harness`

- Story: [`../STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md`](../STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md)
- Prerequisite: HOST Present · AUTH core Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000067-20261122-capy-edge-01-auth-http-session-surface`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-01 · `task-scr-capybara-t05-unit-harness`  
**Scaffolded:** 2026-11-22T11:22:04Z  
---

## Task: implement — Unit harness

### Цель
Unit/harness for handlers without Railway; do not claim Phase 2 Done from unit alone (AC-I06 honesty).

Target: `host/authHttp.js` · wire via `host/server.js` · paths `/auth/{challenge,verify,session,logout}`. Do not invent AC. Bootstrap = EDGE-02 OOS.

### Code Facts
- HOST: `host/{health,server,start}.js` + `npm start` Present.
- HTTP `/auth` routes: Absent as-of scaffold.
- AUTH core: `packages/core/src/auth/` Present.

### AC/DoD
- [x] Unit/harness green
- [x] Health no secret leak covered
- [x] No Phase 2 Done claim from unit alone

### Где менять
- `capybara/host/authHttp.js` (new · U1)
- `capybara/host/server.js` / `health.js` compose
- tests under `capybara/tests/unit/` (t05)

### Out of scope
- EDGE-02 bootstrap · EDGE-03 probe · REQ-09/10 · Express CRUD · invent AC.

### Проверка
`cd capybara && npm test`
