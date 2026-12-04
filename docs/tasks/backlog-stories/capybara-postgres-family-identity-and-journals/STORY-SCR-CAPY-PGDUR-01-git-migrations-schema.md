# STORY-SCR-CAPY-PGDUR-01 — Git-owned Postgres migrations (logical schema)

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-01-git-migrations-schema`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T17:55:15Z) → [pipeline](../../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema/) · pkg-000098 · gate PASS · OPEN=0 · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) §2 · §6
- **Architecture:** [`../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md`](../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md) · [`00-overview.md`](../../architecture/12-postgres-family-identity-and-journals/00-overview.md)
- **Proposal matrix:** C4 · C9 · foundation AC-P01…P04 — [`../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** —
- **Blocks:** PGDUR-02, PGDUR-03, PGDUR-04
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T17:47:34Z`

## Scope
- Git-owned SQL migrations under **`capybara/supabase/migrations/`** with filenames `YYYYMMDDHHMMSS_<slug>.sql` (timestamp from `--print-utc-now` at implement).
- Create tables (exact names locked): `families`, `memberships`, `invites`, `verified_address_proofs`, `activity_journal_entries`, `advance_journal_entries`, `debt_journal_entries`.
- Journal tables include `mode` ∈ {`mock`,`gfl_reality`}.
- Columns = fields from as-is `MembershipStore` / `InviteStore` / AddressProof + mode — no invent beyond REQ/arch/as-is.
- Target existing Supabase project family as Auth — do not invent a new project.

## Out of scope
- Runtime adapters (PGDUR-02) · proof write path (03) · journal writers (04) · live Pass (05) · NDJSON bulk import · `pg` driver · Auth users DDL · challenge/bearer/sign_token tables · empty stub SQL «so path exists» before implement body

## Verified current state
- `capybara/supabase/migrations/` **Present** (P3) · seven locked tables
- Auth users durable via REQ-09; adapters/writers deferred (PGDUR-02…04)
- Soft≠Live: SQL Present ≠ invent REQ-12 Done / Live Pass

## Acceptance Criteria
- [x] AC-M01: Migrations Present under `capybara/supabase/migrations/` for all seven locked table names
- [x] AC-M02: Migrations target Supabase Postgres (same project family as Auth) — not Mongo
- [x] AC-M03: No pending-challenge / bearer / sign_token tables
- [x] AC-M04: Column set traceable to MembershipStore / InviteStore / AddressProof + `mode` — no silent invent fields
- [x] AC-M05: npm test / docs alone ≠ REQ-12 Done

## Точки в коде
- Field sources: [`../../../../packages/core/src/membership/MembershipStore.js`](../../../../packages/core/src/membership/MembershipStore.js) · [`../../../../packages/core/src/invite/InviteStore.js`](../../../../packages/core/src/invite/InviteStore.js) · `verifyAddressProof` AddressProof
- Target: `capybara/supabase/migrations/` Present (P3)

## Dependencies
None. Soft: arch-12 Present.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Migrations directory | `capybara/supabase/migrations/` Present |
| t02 | Identity tables | `families` · `memberships` · `invites` |
| t03 | Proof + journals | `verified_address_proofs` · three journal tables + `mode` |
| t04 | Apply to existing Supabase project | Document apply seam; no new project invent |

## Validation Gate
- [x] t01–t04 Done · AC-M01…M05 PASS (gate Date 2026-11-27T17:55:15Z · npm 576)
- Soft≠Live · do **not** claim REQ-12 / Phase 3 Done from this story alone

## Handoff
P3 Done `2026-11-27T17:55:15Z` · tip pkg-000098 · gate PASS · OPEN=0 · Soft≠Live · await OP **P4**.
