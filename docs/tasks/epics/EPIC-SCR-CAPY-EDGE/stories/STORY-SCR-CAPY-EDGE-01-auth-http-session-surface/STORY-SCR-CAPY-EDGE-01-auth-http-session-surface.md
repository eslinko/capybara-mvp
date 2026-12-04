# STORY-SCR-CAPY-EDGE-01 — Compose identity HTTP + `/auth` session surface

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-01-auth-http-session-surface`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T11:26:49Z)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) §2 · AC-I03 · AC-I05
- **Architecture:** [`../../../../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md`](../../../../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md)
- **Depends:** Soft HOST-01…03 · AUTH-01…03
- **Blocks:** EDGE-02, EDGE-03
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md`
- **Package:** `pkg-000067-20261122-capy-edge-01-auth-http-session-surface`
- **Scaffolded:** `2026-11-22T11:22:04Z`
- **P3 Done:** `2026-11-22T11:26:49Z`
- **P1.3 picks:** U1 `host/authHttp.js` · U2 `/auth/{challenge,verify,session,logout}`

## Scope
- Compose identity HTTP into `host/` `node:http` (same `npm start`).
- `/auth/*` challenge → verify → Bearer session → logout.
- Preserve `GET /health` (AC-I05); env keyMap fail-closed for identity ops.
- Unit harness; no Phase 2 Done claim from unit alone (AC-I06).

## Out of scope
- EDGE-02/03/04 · REQ-09/10 · Express CRUD

## Verified current state (as-of-P3)
- `host/authHttp.js` **Present** · compose in `host/server.js`
- `/auth/{challenge,verify,session,logout}` **Present** under test
- Auth port default: memory-double (REQ-09 live residual)

## Acceptance Criteria
- [x] `/auth` challenge → verify → Bearer session → logout works under test (AC-I03)
- [x] `GET /health` still 200 minimal ok; no env/secret leak (AC-I05)
- [x] Missing required auth env classes → fail-closed for identity ops
- [x] Same process as `npm start` (no second service)
- [x] Unit/harness green; do not claim Phase 2 Done from unit alone

## Точки в коде
- `host/authHttp.js` · `host/server.js` · `host/health.js` · `host/start.js`
- `tests/unit/host-auth-http-edge.test.js`
- `packages/core/src/auth/`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-compose-identity-module | 🟢 Done |
| t02 | task-scr-capybara-t02-auth-challenge-verify | 🟢 Done |
| t03 | task-scr-capybara-t03-bearer-session-logout | 🟢 Done |
| t04 | task-scr-capybara-t04-env-keymap-fail-closed | 🟢 Done |
| t05 | task-scr-capybara-t05-unit-harness | 🟢 Done |

## Validation Gate
- [x] AC-I03/I05 harness + `cd capybara && npm test` → **439 passing** (2026-11-22T11:26:49Z)
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md) **PASS**
