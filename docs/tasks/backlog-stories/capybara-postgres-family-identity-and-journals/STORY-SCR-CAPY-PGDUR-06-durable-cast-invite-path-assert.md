# STORY-SCR-CAPY-PGDUR-06 — Durable cast path assert (bootstrap + invite + verify-bind)

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert`
- **Epic:** `EPIC-SCR-CAPY-PGDUR` (backlog only — **name≠create** epic tree)
- **Status:** 🟢 Done (P3 2026-11-27T20:19:13Z) · gate PASS · OPEN=0 · Soft≠Live · Live cast Residual OK · await OP P4 · source retained
- **Parent REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) §0 Verified + AC-P01/P02/P06
- **Architecture (Nested tech):** extend [`../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md`](../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md)
- **Depends:** soft PGDUR-02 · soft PGDUR-03 · soft INV-04/05 (host invite + verify-bind)
- **Blocks:** honest Live cast Pass (continues PGDUR-05 / EDGE-08 Residual)
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T20:01:22Z`

## Scope
- Soft-assert production compose uses Postgres stores for **all** family-write cast ops: `POST /auth/bootstrap`, `POST /auth/invite`, verify→`bindInviteeAndAccept` (+ proof persist PGDUR-03).
- Expose non-secret store **kind** (`postgres` | `fail-closed` | `memory-inject`) via `describeAuthEnvPresence` / startup log — operator sees SoT without guessing Table Editor vs RAM process.
- Soft unit: `createClient` Present → `PostgresMembershipStore` / `PostgresInviteStore`; invite + bootstrap use `runtime.*Store` (not ad-hoc Memory).
- Operator checklist Soft≠Live: ok bootstrap ⇒ `families` row; invite ⇒ `invites`; child verify ⇒ `memberships`. **Live Pass Residual OK** — link PGDUR-05 / EDGE-08; do **not** claim Done here.
- `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` = address defaults only — **not** durability switches.

## Out of scope
- Invent Live Pass / REQ-12 Accept · journal writer work (PGDUR-04 Done Soft) · tip flip PGDUR-05 · epic tree scaffold · treat missing pool/parent env as “fix” for empty `families`

## Verified current state (Code Facts)
- Compose: [`../../../../host/server.js`](../../../../host/server.js) → `createAuthRuntime` → [`resolveMembershipInviteStores`](../../../../host/authHttp.js) (~408–461): Postgres iff config + `createClient`; else **FailClosed** (bootstrap must not silent-ok).
- Writes: bootstrap → membership; [`inviteHttp`](../../../../host/inviteHttp.js) → invite; verify → `bindInviteeAndAccept` + `addVerifiedProof`.
- Operator incident Soft≠Live: HTTP `ok` + empty `public.families` ⇒ process SoT ≠ watched Postgres (Memory/old image / wrong project) — FailClosed would error; pool/parent env alone does not explain.
- PGDUR-05 / EDGE-08: Live redeploy Pass **Residual**.

## Acceptance Criteria
- [x] AC-P06-01: Soft unit compose kind=`postgres` when `createClient` Present
- [x] AC-P06-02: Soft unit inviteHttp + verify-bind use same runtime invite/membership stores
- [x] AC-P06-03: `createClient` Absent → FailClosed; bootstrap/invite fail closed (no ok empty RAM success)
- [x] AC-P06-04: startup/presence line reports store kind (no secrets)
- [x] AC-P06-05: Soft≠Live · Live cast evidence Residual OK (≠ invent Pass / REQ-12 Done)

## Nested tech
- Extend arch-12 `03-runtime-env-packaging-verify.md` — cast write matrix → Postgres tables.
- REQ-12 §0 Verified refresh: Soft adapters Present (PGDUR-02/03); production SoT = Postgres when createClient; Live Residual.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | Presence / store kind | `describeAuthEnvPresence` · `host/start.js` log line |
| t02 | Soft unit cast-wire stores | `tests/unit/` · server/authHttp/inviteHttp |
| t03 | REQ-12 §0 Verified state refresh | REQ markdown only |
| t04 | Checklist honesty pointer | FAMILY / RU manuals one line Soft≠Live · no invent Pass |

## Validation Gate (when implemented)
- [x] t01–t04 Done · AC-P06-01…05 Soft PASS
- Soft≠Live · Live cast Residual OK · ≠ invent Pass / REQ-12 Done

## Handoff
P3 Execute Done `2026-11-27T20:19:13Z` · tip pkg-000104 · gate PASS · npm 607 · Soft≠Live · Live cast Residual OK · await OP P4 · source retained.
