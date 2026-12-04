# STORY-SCR-CAPY-EDGE-03 — Gated `profile.self` probe

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T11:38:50Z · pkg-000069 · gate PASS · await OP P4/P8)
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) §2 Gate order · Capability surface · AC-I01 · AC-I02
- **Architecture:** [`../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md`](../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md) · [`00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md)
- **Depends:** EDGE-01
- **Blocks:** EDGE-04
- **Execution skill:** `secure-code-guardian`
- **Materialized:** `2026-11-22T11:17:55Z`

## Scope
- One gated path under `/v1/capabilities/…` for **`profile.self`**.
- Order: DualAuthGate → RoleGate/CatalogAlias (no trust client role).
- Unauth → deny (AC-I01); authed → role ACL live (AC-I02).
- Minimal response (membership/role echo) — no Express CRUD catalog.

## Out of scope
- Bootstrap (EDGE-02) · manual (EDGE-04) · other capability ids · MCP · REQ-09/10 bodies

## Verified current state
- DualAuthGate / RoleGate / CatalogAlias Present · HTTP probe Present (`host/capabilityProbe.js`)
- Path `/v1/capabilities/profile.self` on same `npm start`

## Acceptance Criteria
- [x] Unauthenticated probe → denied (AC-I01)
- [x] With valid dual-auth session → RoleGate/CatalogAlias on `profile.self` (AC-I02)
- [x] Client-claimed role ignored
- [x] Not a full family CRUD API

## Точки в коде
- [`../../../../host/capabilityProbe.js`](../../../../host/capabilityProbe.js) · [`server.js`](../../../../host/server.js)
- [`../../../../packages/core/src/auth/dualAuthGate.js`](../../../../packages/core/src/auth/dualAuthGate.js)
- [`../../../../packages/core/src/roleGate/`](../../../../packages/core/src/roleGate/)
- Tests: [`../../../../tests/unit/host-capability-probe.test.js`](../../../../tests/unit/host-capability-probe.test.js)

## Dependencies
EDGE-01. Soft: AUTH-03, CAT Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Probe route | `/v1/capabilities/…` + `profile.self`. **Arch:** [`02-bootstrap-session-and-capability-probe.md`](../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md) |
| t02 | Wire DualAuth→RoleGate | Fail-closed unauth |
| t03 | Unit AC-I01/I02 | deny/allow matrix |

## Validation Gate
- [x] AC-I01/I02 unit + `cd capybara && npm test` → **453 passing** (2026-11-22T11:38:50Z)
