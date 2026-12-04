# STORY-SCR-CAPY-EDGE-02 — Bootstrap HTTP + pool/parent env fields

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T11:33:03Z)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) §2 Bootstrap · Pool vs parent · AC-I04
- **Architecture:** [`../../../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md`](../../../../../architecture/08-identity-http-edge-on-host/02-bootstrap-session-and-capability-probe.md)
- **Depends:** EDGE-01
- **Blocks:** EDGE-04
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md`
- **Package:** `pkg-000068-20261122-capy-edge-02-bootstrap-http-pool-parent`
- **Scaffolded:** `2026-11-22T11:30:22Z`
- **P3 Done:** `2026-11-22T11:33:03Z`
- **P1.3 picks:** U4 host generates `familyId` when omitted · bootstrap path `/auth/bootstrap`

## Scope
- HTTP bootstrap: signed **pool** + signed **first parent** via core `bootstrapPoolAndFounder`.
- Defaults from **`CAPY_POOL_ADDRESS`** and **`PARENT_ADDRESS`** — separate fields even if values equal.
- Multi-step: reuse `/auth` challenge/verify (proof in verify response) then `POST /auth/bootstrap`.
- When `familyId` omitted, host **generates** one (U4).
- In-memory MembershipStore residual OK (redeploy → re-bootstrap; EDGE-04 pointer).

## Out of scope
- Capability probe (EDGE-03) · full manual (EDGE-04) · REQ-10 POC · membership persist Phase 3
- Merging pool/parent into one env field

## Verified current state (as-of-P3)
- `POST /auth/bootstrap` **Present** in `host/authHttp.js`
- Core bootstrap + MembershipStore in-memory **Present**
- Unit harness: `tests/unit/host-auth-http-bootstrap.test.js`

## Acceptance Criteria
- [x] Bootstrap over HTTP requires two proofs (pool + parent) (AC-I04)
- [x] Pool address setting = `CAPY_POOL_ADDRESS` distinct from `PARENT_ADDRESS`
- [x] Equal hex values allowed without merging fields
- [x] Second bootstrap on live family rejected (core behavior)
- [x] Unit/harness without claiming Phase 2 Done alone

## Точки в коде
- `host/authHttp.js` · `host/server.js` · `host/start.js`
- `packages/core/src/auth/bootstrapPoolAndFounder.js`
- `packages/core/src/membership/MembershipStore.js`
- `tests/unit/host-auth-http-bootstrap.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-bootstrap-http-handler | 🟢 Done |
| t02 | task-scr-capybara-t02-env-pool-parent-defaults | 🟢 Done |
| t03 | task-scr-capybara-t03-wire-core-bootstrap | 🟢 Done |
| t04 | task-scr-capybara-t04-unit-ac-i04 | 🟢 Done |

## Validation Gate
- [x] AC-I04 unit/harness + `cd capybara && npm test` → **448 passing** (2026-11-22T11:33:03Z)
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md) **PASS**
