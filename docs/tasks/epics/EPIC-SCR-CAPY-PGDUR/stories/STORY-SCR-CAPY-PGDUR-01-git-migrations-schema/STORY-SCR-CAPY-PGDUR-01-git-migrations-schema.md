# STORY-SCR-CAPY-PGDUR-01 — Git-owned Postgres migrations (logical schema)

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-01-git-migrations-schema`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T17:55:15Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-01-git-migrations-schema-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-01-git-migrations-schema-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/12-postgres-family-identity-and-journals.md`](../../../../../requirements/12-postgres-family-identity-and-journals.md) §2 · §6
- **Architecture:** [`../../../../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md`](../../../../../architecture/12-postgres-family-identity-and-journals/02-logical-data-and-contracts.md) · [`00-overview.md`](../../../../../architecture/12-postgres-family-identity-and-journals/00-overview.md)
- **Proposal matrix:** C4 · C9 · foundation AC-P01…P04 — [`../../../../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../../../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** —
- **Blocks:** PGDUR-02, PGDUR-03, PGDUR-04
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md`
- **Package:** `pkg-000098-20261127-capy-pgdur-01-git-migrations-schema`
- **Scaffolded:** `2026-11-27T17:52:09Z`
- **Closed (P3):** `2026-11-27T17:55:15Z`
- **Lock:** Soft≠Live · seven locked tables · no invent AC · no empty stub SQL · no invent REQ-12 Done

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
- Auth users durable via REQ-09; adapters/writers still deferred (PGDUR-02…04)
- Soft≠Live: SQL Present ≠ invent REQ-12 Done / Live Pass

## Acceptance Criteria
- [x] AC-M01: Migrations Present under `capybara/supabase/migrations/` for all seven locked table names
- [x] AC-M02: Migrations target Supabase Postgres (same project family as Auth) — not Mongo
- [x] AC-M03: No pending-challenge / bearer / sign_token tables
- [x] AC-M04: Column set traceable to MembershipStore / InviteStore / AddressProof + `mode` — no silent invent fields
- [x] AC-M05: npm test / docs alone ≠ REQ-12 Done

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-migrations-directory | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-identity-tables | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-proof-and-journals | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-apply-existing-supabase-project | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t04 Done · AC-M01…M05 PASS
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md`](./story-acceptance-gate-STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md) **PASS** · Date 2026-11-27T17:55:15Z · npm 576

## Handoff
P3 Execute Done · gate PASS · **P4 PASS** · OPEN=0 · Soft≠Live. Do not invent REQ-12 Done / Live Pass. VAL does not advance phases.
