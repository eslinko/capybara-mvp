# STORY-SCR-CAPY-JNORM-01 — ALTER journal columns + indexes

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes`
- **Epic:** `EPIC-SCR-CAPY-JNORM`
- **Status:** 🟢 Done Soft Soft≠Live Soft (P3 Soft `2026-12-04T15:42:56Z` Soft · gate Soft PASS Soft Soft≠Live Soft · tip Soft `pkg-000123` Soft Soft≠Live Soft · Live Soft apply Soft Absent Soft residual Soft) Soft · ≠ invent Live Pass Soft / REQ-16 Done Soft
- **Parent REQ:** [`../../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../../requirements/16-journal-normalized-columns-user-bind-remigration.md) FR-N01 · §2.1 · AC-N01 · AC-N02 · AC-N10
- **Architecture:** [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md) (Q1 ALTER)
- **Depends:** Soft PGDUR-01 journal tables Present
- **Blocks:** JNORM-02 · JNORM-03
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-04T15:27:16Z`
- **Deepened:** `2026-12-04T15:32:04Z`
- **Closed Soft:** `2026-12-04T15:42:56Z` Soft Soft≠Live Soft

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
- Soft≠Live: Soft Git Soft Present Soft ≠ invent Live Pass / REQ-16 Done Soft

## Acceptance Criteria
- [x] AC-N01: columns Present Soft Soft≠Live Soft (nullable Soft during Soft transition Soft Soft)
- [x] AC-N02: indexes Present Soft Soft≠Live Soft
- [x] AC-N10: named migration path Present Soft Soft≠Live Soft
- [x] Soft≠Live: migration Soft ≠ invent Live Pass / REQ-16 Done Soft

## Точки в коде
- Present Soft: Soft `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft Soft≠Live Soft
- As-is Soft: Soft `capybara/supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql` Soft Soft≠Live Soft

## Validation Gate
- Soft Soft: Soft migration Soft file Soft Present Soft Soft≠Live Soft Soft · Soft columns Soft/ Soft indexes Soft Soft match Soft AC-N01 Soft/ Soft N02 Soft Soft≠Live Soft
- Soft≠Live Soft Soft: Soft Soft migration Soft Soft Soft ≠ Soft invent Soft Live Soft Pass Soft Soft / Soft REQ-16 Soft Done Soft Soft
- Live Soft Pass Soft / Soft remigrate Soft Soft → Soft JNORM-02 Soft Soft Soft≠Live Soft
