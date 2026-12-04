# STORY-SCR-CAPY-EDGE-01 — Compose identity HTTP + `/auth` session surface

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-01-auth-http-session-surface`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T11:26:49Z · pkg-000067 · gate PASS · await OP P4/P8)
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) §2 Process/Health/Identity ops/Secrets · AC-I03 · AC-I05
- **Architecture:** [`../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md`](../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md) · [`00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md) · [`03-env-verify-coexistence-residual.md`](../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md)
- **Depends:** —
- **Blocks:** EDGE-02, EDGE-03
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-22T11:17:55Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface/`](../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface/) · APPLY `2026-11-22T11:22:04Z`
- **P1.3 picks:** U1 `host/authHttp.js` · U2 `/auth/{challenge,verify,session,logout}`

## Scope
- Compose identity HTTP module into existing `host/` `node:http` server (no Express CRUD product API).
- Namespace **`/auth/*`**: challenge, verify address proof, session validate, logout (Bearer).
- Preserve `GET /health` open, no secrets (AC-I05).
- Production host keyMap: `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (+ optional `SUPABASE_SERVICE_ROLE_KEY` alias), `CAPY_BEARER_SECRET`; fail-closed when identity routes need auth classes.
- Unit/harness for handlers without claiming Phase 2 Done (AC-I06 honesty pointer).

## Out of scope
- Bootstrap HTTP (EDGE-02) · capability probe (EDGE-03) · operator manual body (EDGE-04)
- REQ-09 live `@supabase/supabase-js` · REQ-10 MetaMask/POC
- Exact path suffix invent beyond `/auth/*` namespace (arch U2 — pick in P1.3, document)

## Verified current state
- Host `/health` Present · HTTP `/auth/*` Present (`host/authHttp.js`) · AUTH core Present
- Live Supabase port: residual (REQ-09) · default memory-double for bind

## Acceptance Criteria
- [x] `/auth` challenge → verify → Bearer session → logout works on host entry under test (AC-I03)
- [x] `GET /health` still 200 minimal ok; no env/secret leak (AC-I05)
- [x] Missing required auth env classes → fail-closed for identity ops (not silent memory fallback in production wiring)
- [x] Same process as `npm start` (no second service)
- [x] Unit/harness green; do not claim Phase 2 Done from unit alone

## Точки в коде
- [`../../../../host/authHttp.js`](../../../../host/authHttp.js) · [`health.js`](../../../../host/health.js) · [`server.js`](../../../../host/server.js) · [`start.js`](../../../../host/start.js)
- [`../../../../packages/core/src/auth/`](../../../../packages/core/src/auth/)
- Tests: [`../../../../tests/unit/host-auth-http-edge.test.js`](../../../../tests/unit/host-auth-http-edge.test.js)

## Dependencies
Soft: HOST-01, AUTH-01…03 Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Compose identity module | Wire into createHostServer; keep health. **Arch:** [`01-components-and-http-surface.md`](../../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md) |
| t02 | `/auth` challenge+verify | Core AUTH contracts |
| t03 | Bearer session validate+logout | `Authorization: Bearer` |
| t04 | Env keyMap | SUPABASE_* + CAPY_BEARER_SECRET fail-closed. **Arch:** [`03-env-verify-coexistence-residual.md`](../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) |
| t05 | Unit harness | No Railway required for unit |

## Validation Gate
- [x] AC-I03/I05 harness + `cd capybara && npm test` → **439 passing** (2026-11-22T11:26:49Z)
