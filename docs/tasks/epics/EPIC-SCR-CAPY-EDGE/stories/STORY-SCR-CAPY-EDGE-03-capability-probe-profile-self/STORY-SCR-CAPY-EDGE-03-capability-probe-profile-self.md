# STORY-SCR-CAPY-EDGE-03 — Gated `profile.self` probe

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T11:38:50Z)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) §2 Gate order · Capability surface · AC-I01 · AC-I02
- **Architecture:** [`../../../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md`](../../../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md)
- **Depends:** EDGE-01
- **Blocks:** EDGE-04
- **Execution skill:** `secure-code-guardian`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md`
- **Package:** `pkg-000069-20261122-capy-edge-03-capability-probe-profile-self`
- **Scaffolded:** `2026-11-22T11:35:38Z`
- **P3 Done:** `2026-11-22T11:38:50Z`
- **P1.3 picks:** path `/v1/capabilities/profile.self` · DualAuthGate→CatalogAlias→RoleGate · minimal membership/role echo

## Scope
- One gated path `/v1/capabilities/profile.self` for **`profile.self`**.
- Order: DualAuthGate → CatalogAlias → RoleGate (no trust client role).
- Unauth → deny (AC-I01); authed → role ACL live (AC-I02).
- Minimal response (membership/role echo) — no Express CRUD catalog.

## Out of scope
- Bootstrap (EDGE-02) · manual (EDGE-04) · other capability ids · MCP · REQ-09/10 bodies

## Verified current state (as-of-P3)
- `host/capabilityProbe.js` **Present** · compose in `host/server.js`
- Unauth deny + authed allow under unit harness
- Auth port default: memory-double (REQ-09 residual)

## Acceptance Criteria
- [x] Unauthenticated probe → denied (AC-I01)
- [x] With valid dual-auth session → RoleGate/CatalogAlias on `profile.self` (AC-I02)
- [x] Client-claimed role ignored
- [x] Not a full family CRUD API

## Точки в коде
- `host/capabilityProbe.js` · `host/server.js` · `host/start.js`
- `packages/core/src/auth/dualAuthGate.js` · `packages/core/src/roleGate/`
- `tests/unit/host-capability-probe.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-probe-route | 🟢 Done |
| t02 | task-scr-capybara-t02-wire-dualauth-rolegate | 🟢 Done |
| t03 | task-scr-capybara-t03-unit-ac-i01-i02 | 🟢 Done |

## Validation Gate
- [x] AC-I01/I02 unit + `cd capybara && npm test` → **453 passing** (2026-11-22T11:38:50Z)
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md) **PASS**
