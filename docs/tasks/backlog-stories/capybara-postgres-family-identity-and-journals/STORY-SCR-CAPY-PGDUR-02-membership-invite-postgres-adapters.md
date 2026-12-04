# STORY-SCR-CAPY-PGDUR-02 — Membership + Invite Postgres adapters (host fail-closed)

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T18:22:09Z) → [pipeline](../../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters/) · pkg-000099 · gate PASS · OPEN=0 · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) §2 · FR-P01 · FR-P02 · FR-P05 · AC-P01,P02,P05,P06,P08
- **Architecture:** [`../../architecture/12-postgres-family-identity-and-journals/01-components-and-client-seam.md`](../../architecture/12-postgres-family-identity-and-journals/01-components-and-client-seam.md) · [`03-runtime-env-packaging-verify.md`](../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md)
- **Proposal matrix:** C1 · C2 · C3 · C4 · AC-P01/P02/P05/P06 — [`../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** PGDUR-01
- **Blocks:** PGDUR-05
- **Related:** [`STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`](STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md) Todo Soft≠Live (cast path assert) · tip no flip this Done key
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T17:47:34Z`

## Scope
- Postgres-backed Membership + Invite with **same method surface** as RAM stores; inject via `createAuthRuntime`.
- Tables: `families`, `memberships`, `invites` (names locked PGDUR-01).
- Client: `@supabase/supabase-js` service; reuse `SUPABASE_URL` / `SUPABASE_SECRET_KEY` (+ alias).
- Production durable mode: fail-closed if env missing/invalid — **no silent RAM-only SoT**.
- Memory doubles remain for unit inject (AC-P08).

## Out of scope
- Verified proof rows (PGDUR-03) · journal writers (04) · live redeploy Pass alone (05) · challenge/Bearer durability · opaque invite token · invent `pg` / `DATABASE_URL`

## Verified current state
- `createAuthRuntime` defaults `new MembershipStore()` / `new InviteStore()` — [`../../../../host/authHttp.js`](../../../../host/authHttp.js)
- EDGE-08 Residual: durability Absent — [`../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`](../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md)

## Acceptance Criteria
- [x] AC-P01: production host primary store for Family + Membership (+ pool/bootstrapped) = Postgres (`families` / `memberships`)
- [x] AC-P02: invites in `invites` survive process restart / durable store contract
- [x] AC-P06: missing/invalid config → fail-closed durable paths; no silent empty RAM success
- [x] AC-P08 unit: memory doubles still injectable; this story alone ≠ Phase 3 Done
- [x] AC-P07 class: secrets not leaked via health/auth error bodies on durable wiring

## Точки в коде
- [`../../../../host/authHttp.js`](../../../../host/authHttp.js) `createAuthRuntime`
- [`../../../../packages/core/src/membership/MembershipStore.js`](../../../../packages/core/src/membership/MembershipStore.js)
- [`../../../../packages/core/src/invite/InviteStore.js`](../../../../packages/core/src/invite/InviteStore.js)

## Dependencies
Hard: PGDUR-01. Soft: SBPORT live Auth Present (REQ-09).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Membership Postgres adapter | same surface → `families` / `memberships` |
| t02 | Invite Postgres adapter | same surface → `invites` |
| t03 | Host wiring fail-closed | config Present → durable; no silent RAM SoT |
| t04 | Unit inject doubles | memory remains for `npm test` |

## Validation Gate
- [x] t01–t04 Done · AC-P01…P08 PASS (gate Date 2026-11-27T18:22:09Z · npm 582)
- Soft≠Live · do **not** claim REQ-12 Done / invent live Pass (→ PGDUR-05)

## Handoff
P3 Done `2026-11-27T18:22:09Z` · tip pkg-000099 · gate PASS · OPEN=0 · Soft≠Live · await OP **P4**.
