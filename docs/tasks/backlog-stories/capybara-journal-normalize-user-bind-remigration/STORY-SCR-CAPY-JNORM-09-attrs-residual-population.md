# STORY-SCR-CAPY-JNORM-09 — Attrs residual population

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-09-attrs-residual-population`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (backlog only — **name≠create** Nested T)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md)
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md)
- **Gap:** [`../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) **G-ATTR-01 · G-COL-01**
- **Depends:** soft JNORM-08
- **Blocks:** soft JNORM-10 · soft JNORM-12 · soft JNORM-13
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-12-08T11:14:34Z`
- **Soft≠Live:** Soft ≠ invent Live Pass / REQ-16 Done

## Scope
- **G-ATTR-01:** Stop leaving `attrs: null` in remigrate / columnar write path; populate `attrs` jsonb with type-specific tails that have no dedicated columns.
- **G-COL-01:** Contract lock = residual lives in **`attrs`**, not invent per-type physical tables (arch-02). Document field inventory Soft≠Live (day expected/actual/owed; payment period/days; activity_validated metric fields; debt sanctions/override/…).
- Remigrate backfill Soft + Soft unit Soft≠Live.

## Out of scope
- New physical columns per activity type · DROP payload (→ JNORM-13) · store nullable DDL (→ JNORM-10)
- invent Nested T · tip flip · invent Live Pass

## Verified current state
- Remigrate sets `attrs: null` always ([`remigrateNormalizedRunner.js`](../../../../packages/core/src/journals/remigrateNormalizedRunner.js)).
- Live Soft children activity: `attrs_null = n` for all entry_types (gap analysis §0).
- Arch-02: activity type-specific tail → `attrs` jsonb.

## Acceptance Criteria
- [ ] AC-ATTR-01: Soft remigrate/write path fills `attrs` for known type tails (inventory in story/arch Soft≠Live)
- [ ] AC-COL-01: Explicit contract Soft: residual → `attrs` · ≠ invent new per-type tables Soft≠Live
- [ ] AC-ATTR-02: Soft unit covers at least day|payment|activity_validated|debt sanction-style residual Soft≠Live
- [ ] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

## Technical solution
1. Define residual key sets per `entry_type` / debt·advance event type from writers.
2. Remigrate `buildNormalizedColumns` + store columnar write: copy residual into `attrs`.
3. Soft unit + Soft re-apply verify Soft≠Live.

## Точки в коде
- [`remigrateNormalizedRunner.js`](../../../../packages/core/src/journals/remigrateNormalizedRunner.js)
- Writers: [`activityJournal.js`](../../../../packages/core/src/daily-payments/activityJournal.js) · [`ndjsonLogWriter.js`](../../../../packages/core/src/daily-payments/ndjsonLogWriter.js) · [`debtWriter.js`](../../../../packages/core/src/debt/debtWriter.js) · [`advanceWriter.js`](../../../../packages/core/src/advance/advanceWriter.js)
- [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) column build path

## Dependencies
soft JNORM-08 · blocks soft JNORM-10 · soft JNORM-12 · soft JNORM-13

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | attrs-inventory-contract | Inventory residual keys; lock attrs-not-new-tables Soft≠Live |
| t02 | remigrate-writers-attrs-fill | Fill `attrs` in remigrate (+ write path if Present Soft) |
| t03 | soft-unit-attrs | Soft unit AC-ATTR-02 Soft≠Live |

## Validation Gate
- Soft unit Present Soft · Soft≠Live · name≠create Nested T · ≠ invent Live Pass / REQ-16 Done
