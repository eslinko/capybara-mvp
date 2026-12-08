# STORY-SCR-CAPY-JNORM-01 — ALTER journal columns + indexes

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes`
- **Epic:** `EPIC-SCR-CAPY-JNORM`
- **Status:** 🟢 Done Soft≠Live (P3 `2026-12-04T15:42:56Z` · gate PASS Soft≠Live · tip `pkg-000123` Soft≠Live · Live apply Absent residual) · ≠ invent Live Pass / REQ-16 Done
- **Parent REQ:** [`../../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../../requirements/16-journal-normalized-columns-user-bind-remigration.md) FR-N01 · §2.1 · AC-N01 · AC-N02 · AC-N10
- **Architecture:** [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md) (Q1 ALTER)
- **Depends:** PGDUR-01 journal tables Present
- **Blocks:** JNORM-02 · JNORM-03
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-04T15:27:16Z`
- **Deepened:** `2026-12-04T15:32:04Z`
- **Closed:** `2026-12-04T15:42:56Z` Soft≠Live

## Scope
- Git migration: ALTER `activity_journal_entries` / `debt_journal_entries` / `advance_journal_entries` **in place** (same table names).
- Add columns per REQ §2.1 (common + debt/advance flat + activity shared + `attrs`); indexes `(family_id, user_id, recorded_at)`, `(mode, entry_type|event_type)`.
- Keep RLS service-role posture (REQ-14); do not invent anon open policies.
- Dual-write blob+columns forever **forbidden** (write path → later stories).

## Out of scope
- Remigrate apply · store bind · DROP `payload` · invent identity rows · MCP Live Pass · shadow-table swap

## Verified current state
- Blob DDL Present: `capybara/supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql`
- REQ-16 migration Present Soft≠Live: `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql`
- Soft≠Live: Git Present ≠ invent Live Pass / REQ-16 Done

## Acceptance Criteria
- [x] AC-N01: columns Present Soft≠Live (nullable during transition)
- [x] AC-N02: indexes Present Soft≠Live
- [x] AC-N10: named migration path Present Soft≠Live
- [x] Soft≠Live: migration ≠ invent Live Pass / REQ-16 Done

## Точки в коде
- Present: `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live
- As-is: `capybara/supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql` Soft≠Live

## Validation Gate
-: migration file Present Soft≠Live · columns / indexes match AC-N01 / N02 Soft≠Live
- Soft≠Live: migration ≠ invent Live Pass / REQ-16 Done
- Live Pass / remigrate → JNORM-02 Soft≠Live
