# 02 — Schema ALTER and column contracts

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-04T15:22:45Z`  
**Interview locks:** Q1 · REQ-16 §2.1

## Evolve strategy (Q1)

**ALTER in place** on:

- `activity_journal_entries`  
- `debt_journal_entries`  
- `advance_journal_entries`  

Add normalized columns + indexes; backfill; keep table names (arch-14 / import continuity). **No** shadow-table swap as primary path.

As-is blob only: [`supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql`](../../../supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql).

## Logical columns (REQ §2.1 — no invent beyond REQ + locks)

**Common:** `id`, `mode`, `family_id` (FK families), `user_id` (= memberships.user_id), `entry_type`|`event_type`, `recorded_at`, indexes `(family_id, user_id, recorded_at)`, `(mode, entry_type)`.

**Debt / advance:** flat obligation fields + `scope_*` + optional `attrs` jsonb residual. No child tables for nested `scope`/`amounts`.

**Activity:** shared nullable money/address columns + `attrs` jsonb for type-specific tail (`period`, `days`, `metricDef`, `split`, day expected/actual/owed, …). No per-type physical tables in this REQ.

**Attrs residual inventory Soft≠Live (JNORM-09 Soft≠Live / G-COL-01 Soft≠Live):** field allowlists live in pipeline story [`STORY-SCR-CAPY-JNORM-09-attrs-residual-population.md`](../../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-09-attrs-residual-population/STORY-SCR-CAPY-JNORM-09-attrs-residual-population.md) Soft≠Live + code `ACTIVITY_ATTRS_KEYS_BY_TYPE` / `DEBT_ADVANCE_ATTRS_KEYS` Soft≠Live in `packages/core/src/journals/remigrateNormalizedRunner.js` Soft≠Live · residual → `attrs` · ≠ invent per-type tables Soft≠Live · Live Pass Absent Soft≠Live.

Addresses in `from_addr`/`to_addr` = chain evidence columns, **not** subject FK.

## Legacy `payload`

- Transition: dual-**read** allowed.  
- Dual-**write** forever **forbidden**.  
- Deprecate/drop blob-as-only-SoT after verify (REQ AC-N08) — exact DROP timing = Open Unknown in overview.

## Named future path

`capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` — **Present Soft Soft≠Live Soft** Soft (JNORM-01 Soft implement Soft Soft≠Live Soft Soft · Soft Soft ≠ invent Soft Live Soft Pass Soft Soft / Soft Soft REQ-16 Soft Done Soft Soft Soft). Soft remigrate Soft tooling Soft Soft → Soft Soft JNORM-02 Soft Soft Soft≠Live Soft Soft.
