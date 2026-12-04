## Task workspace — `task-scr-capybara-t01-bootstrap-http-handler`

- Story: [`../STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md`](../STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md)
- Prerequisite: EDGE-01 `/auth` Present · core `bootstrapPoolAndFounder` Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000068-20261122-capy-edge-02-bootstrap-http-pool-parent`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-02 · `task-scr-capybara-t01-bootstrap-http-handler`  
**Scaffolded:** 2026-11-22T11:30:22Z  
---

## Task: implement — Bootstrap HTTP handler

### Цель
HTTP handler for bootstrap under `/auth/bootstrap` that consumes dual proofs (pool + parent). Arch: `02-bootstrap-session-and-capability-probe.md` DP7-A. Do not invent AC.

### Code Facts
- EDGE-01: `host/authHttp.js` Present (`/auth/{challenge,verify,session,logout}`).
- HTTP bootstrap: Absent as-of scaffold.
- Core: `packages/core/src/auth/bootstrapPoolAndFounder.js` Present.

### AC/DoD
- [ ] Bootstrap over HTTP requires two proofs (pool + parent) (AC-I04)

### Где менять
- `capybara/host/authHttp.js` (extend) / compose via `host/server.js`
- tests under `capybara/tests/unit/` (t04)

### Out of scope
- EDGE-03 probe · EDGE-04 manual · REQ-09/10 · merge pool/parent env · invent AC.

### Проверка
`cd capybara && npm test`
