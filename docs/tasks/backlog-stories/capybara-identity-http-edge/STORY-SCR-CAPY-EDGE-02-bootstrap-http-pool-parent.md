# STORY-SCR-CAPY-EDGE-02 — Bootstrap HTTP + pool/parent env fields

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T11:33:03Z · pkg-000068 · gate PASS · await OP P4/P8)
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) §2 Bootstrap · Pool vs parent · AC-I04
- **Architecture:** [`../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md`](../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md) · [`00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md)
- **Depends:** EDGE-01
- **Blocks:** EDGE-04
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-22T11:17:55Z`

## Scope
- HTTP bootstrap: signed **pool** + signed **first parent** (REQ-04 AC-A05/A06 via core `bootstrapPoolAndFounder`).
- Defaults from **`CAPY_POOL_ADDRESS`** and **`PARENT_ADDRESS`** — separate fields even if values equal.
- Multi-step: reuse `/auth` challenge/verify then bootstrap POST (arch DP7-A).
- When `familyId` omitted, host **generates** one (arch U4 default at materialize).
- In-memory MembershipStore residual OK (redeploy → re-bootstrap; document pointer for EDGE-04).

## Out of scope
- Capability probe (EDGE-03) · full manual (EDGE-04) · REQ-10 POC · membership persist Phase 3
- Merging pool/parent into one env field

## Verified current state
- Core bootstrap Present · HTTP `POST /auth/bootstrap` Present (`host/authHttp.js`)
- `.env.example` documents `CAPY_POOL_ADDRESS` distinct from `PARENT_ADDRESS`
- MembershipStore in-memory residual (EDGE-04)

## Acceptance Criteria
- [x] Bootstrap over HTTP requires two proofs (pool + parent) (AC-I04)
- [x] Pool address setting = `CAPY_POOL_ADDRESS` distinct from `PARENT_ADDRESS`
- [x] Equal hex values allowed without merging fields
- [x] Second bootstrap on live family rejected (core behavior)
- [x] Unit/harness without claiming Phase 2 Done alone

## Точки в коде
- [`../../../../host/authHttp.js`](../../../../host/authHttp.js) · [`server.js`](../../../../host/server.js)
- [`../../../../packages/core/src/auth/bootstrapPoolAndFounder.js`](../../../../packages/core/src/auth/bootstrapPoolAndFounder.js)
- [`../../../../packages/core/src/membership/MembershipStore.js`](../../../../packages/core/src/membership/MembershipStore.js)
- Tests: [`../../../../tests/unit/host-auth-http-bootstrap.test.js`](../../../../tests/unit/host-auth-http-bootstrap.test.js)

## Dependencies
EDGE-01. Soft: AUTH-04 Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Bootstrap HTTP handler | Consume dual proofs. **Arch:** [`02-bootstrap-session-and-capability-probe.md`](../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md) |
| t02 | Env defaults | CAPY_POOL_ADDRESS / PARENT_ADDRESS |
| t03 | Wire core bootstrap | No reimplement; generate familyId when omitted |
| t04 | Unit AC-I04 | same/diff addresses; reject replay |

## Validation Gate
- [x] AC-I04 unit/harness + `cd capybara && npm test` → **448 passing** (2026-11-22T11:33:03Z)
