# STORY-SCR-CAPY-JNORM-10 — Payload nullable + columns-primary write

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-10-payload-nullable-columns-primary-write`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (backlog only — **name≠create** Nested T)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md)
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md) · [`02-schema-alter-and-column-contracts.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md)
- **Gap:** [`../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) **G-DDL-01**
- **Depends:** soft JNORM-09
- **Blocks:** soft JNORM-11 · soft JNORM-13
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-12-08T11:14:34Z`
- **Soft≠Live:** ≠ invent Live Pass / DROP Done / REQ-16 Done

## Scope
- **G-DDL-01:** Migration: relax `payload jsonb NOT NULL` on the three journal tables (nullable payload allowed Soft≠Live).
- Store: `_append` / `upsertNormalized` support columns-primary write without hard-requiring payload blob when columnar fields Present (FailClosed rules documented Soft≠Live).
- Dual-write forever remains **forbidden** (arch-05).

## Out of scope
- Actual DROP column `payload` (→ JNORM-13 OP gate) · list/projection consumers (→ JNORM-11)
- invent Nested T · tip flip · invent Live Pass

## Verified current state
- Base DDL: `payload jsonb NOT NULL` ([`20261127175331_pgdur01_proof_and_journals.sql`](../../../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql)); REQ-16 ALTER keeps blob required.
- [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js):
  - `upsertNormalized` — `input.payload` object required (L221–224); row always includes `payload: input.payload`.
  - `_append` — `input.payload` object required (L328–331); insert always persists blob (+ optional `buildNormalizedColumns` when `user_id` Present).
- Columns-primary write without blob = **Absent** until this story Soft≠Live.

## Acceptance Criteria
- [ ] AC-DDL-01: migration Present making `payload` nullable on activity/debt/advance journal tables Soft≠Live
- [ ] AC-DDL-02:: store can persist columns-primary row without mandatory blob when columns Present (contract Soft≠Live)
- [ ] AC-DDL-03: Dual-write forever still FailClosed Soft≠Live
- [ ] Soft≠Live · ≠ invent DROP payload Done · ≠ invent Live Pass / REQ-16 Done

## Technical solution
1. New Supabase migration: `ALTER … ALTER COLUMN payload DROP NOT NULL` (three tables).
2. Store write path: accept columns-primary input; payload optional when normalized columns sufficient Soft≠Live.
3. Soft unit Soft≠Live.

## Точки в коде
- `capybara/supabase/migrations/` (new migration — name≠create until implement)
- [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js)

## Dependencies
soft JNORM-09 · blocks soft JNORM-11 · soft JNORM-13 · parallel soft JNORM-12 OK

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | migration-payload-nullable | ALTER DROP NOT NULL on three journal `payload` columns Soft≠Live |
| t02 | store-columns-primary-write | Append/upsert without hard-require blob Soft≠Live |
| t03 | soft-unit-ddl-write | Soft unit AC-DDL-02/03 Soft≠Live |

## Validation Gate
- migration + Soft unit Present after implement · Soft≠Live · name≠create Nested T · ≠ invent Live Pass / REQ-16 Done
