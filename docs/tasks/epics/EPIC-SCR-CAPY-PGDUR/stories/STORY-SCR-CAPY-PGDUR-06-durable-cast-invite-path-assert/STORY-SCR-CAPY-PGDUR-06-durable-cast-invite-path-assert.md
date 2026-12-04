# STORY-SCR-CAPY-PGDUR-06 — Durable cast path assert (bootstrap + invite + verify-bind)

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T20:19:13Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live · Live cast Residual OK
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/12-postgres-family-identity-and-journals.md`](../../../../../requirements/12-postgres-family-identity-and-journals.md) §0 Verified + AC-P01/P02/P06
- **Architecture (Nested tech):** extend [`../../../../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md`](../../../../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md)
- **Depends:** soft PGDUR-02 · soft PGDUR-03 · soft INV-04/05 (host invite + verify-bind)
- **Blocks:** honest Live cast Pass (continues PGDUR-05 / EDGE-08 Residual)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`
- **Package:** `pkg-000104-20261127-capy-pgdur-06-durable-cast-invite-path-assert`
- **Scaffolded:** `2026-11-27T20:15:44Z`
- **Closed (P3):** `2026-11-27T20:19:13Z`
- **Lock:** Soft≠Live · Live cast Residual OK · ≠ invent Live Pass / REQ-12 Accepted · `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` ≠ durability switches

## Scope
- Soft-assert production compose uses Postgres stores for **all** family-write cast ops: `POST /auth/bootstrap`, `POST /auth/invite`, verify→`bindInviteeAndAccept` (+ proof persist PGDUR-03).
- Expose non-secret store **kind** (`postgres` | `fail-closed` | `memory-inject`) via `describeAuthEnvPresence` / startup log.
- Soft unit: `createClient` Present → Postgres membership/invite; invite + bootstrap use `runtime.*Store`.
- Operator checklist Soft≠Live · **Live Pass Residual OK** — link PGDUR-05 / EDGE-08; do **not** claim Done here.

## Out of scope
- Invent Live Pass / REQ-12 Accept · journal writer work (PGDUR-04 Done Soft) · tip flip PGDUR-05 · epic tree scaffold · treat missing pool/parent env as “fix” for empty `families`

## Verified current state (Code Facts)
- `runtime.storeKind` + `describeAuthEnvPresence(…, { storeKind })` Present Soft≠Live
- `createHostServer` exposes `server.authRuntime` · `start.js` logs `store_kind=`
- Soft unit `pgdur06-durable-cast-invite-path-assert.test.js` Present
- Live cast Pass **Residual OK**

## Acceptance Criteria
- [x] AC-P06-01: Soft unit compose kind=`postgres` when `createClient` Present
- [x] AC-P06-02: Soft unit inviteHttp + verify-bind use same runtime invite/membership stores
- [x] AC-P06-03: `createClient` Absent → FailClosed; bootstrap/invite fail closed (no ok empty RAM success)
- [x] AC-P06-04: startup/presence line reports store kind (no secrets)
- [x] AC-P06-05: Soft≠Live · Live cast evidence Residual OK (≠ invent Pass / REQ-12 Done)

## Точки в коде
- [`../../../../../../host/authHttp.js`](../../../../../../host/authHttp.js) · [`../../../../../../host/start.js`](../../../../../../host/start.js) · [`../../../../../../host/server.js`](../../../../../../host/server.js)
- [`../../../../../../tests/unit/pgdur06-durable-cast-invite-path-assert.test.js`](../../../../../../tests/unit/pgdur06-durable-cast-invite-path-assert.test.js)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-presence-store-kind | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-soft-unit-cast-wire-stores | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-req12-verified-state-refresh | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-checklist-honesty-pointer | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t04 Done · AC-P06-01…05 Soft PASS
- Soft≠Live · Live cast Residual OK
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`](./story-acceptance-gate-STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md) **PASS** · Date 2026-11-27T20:19:13Z · npm 607

## Handoff
P3 Execute Done `2026-11-27T20:19:13Z` · tip pkg-000104 · gate PASS · **P4 PASS** · OPEN=0 · Soft≠Live · Live cast Residual OK. VAL does not advance phases.
