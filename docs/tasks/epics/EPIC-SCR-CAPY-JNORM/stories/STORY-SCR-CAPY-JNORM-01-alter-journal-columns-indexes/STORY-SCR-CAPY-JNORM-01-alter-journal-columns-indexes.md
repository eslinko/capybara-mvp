# STORY-SCR-CAPY-JNORM-01 — ALTER journal columns + indexes

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes`
- **source:** `backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`
- **Status:** 🟢 Done Soft≠Live (P3 `2026-12-04T15:42:56Z` · gate PASS Soft≠Live · Live apply Absent residual) Soft≠Live · ≠ invent Live Pass / REQ-16 Done
- **pkg:** `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes`
- **Scaffolded:** `2026-12-04T15:40:00Z`
- **Closed:** `2026-12-04T15:42:56Z`
- **Skill:** javascript-pro
- **Lock:** Soft≠Live · migration Present ≠ invent Live Pass

## Scope
ALTER three journal tables in place Soft≠Live · columns + indexes. Dual-write forever forbidden. Remigrate / store bind / DROP `payload` → later stories.

## Verified current state (Code Facts)
- blob DDL Present: `capybara/supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql` Soft≠Live
- REQ-16 migration Present Soft≠Live: `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft≠Live
- Soft≠Live: Git Present ≠ invent Live Pass / REQ-16 Done

## Technical subtasks

| ID | Path | Status |
|---------|-----------|-------------|
| t01 | task-scr-capybara-t01-alter-common-columns | 🟢 Done Soft≠Live |
| t02 | task-scr-capybara-t02-alter-debt-advance-flat | 🟢 Done Soft≠Live |
| t03 | task-scr-capybara-t03-alter-activity-shared-attrs | 🟢 Done Soft≠Live |
| t04 | task-scr-capybara-t04-indexes-family-user-time-mode-type | 🟢 Done Soft≠Live |
| t05 | task-scr-capybara-t05-migration-git-path-soft-ne-live | 🟢 Done Soft≠Live |

## Acceptance Gate
- [x] t01–t05 DoD Soft≠Live · ≠ invent Live Pass
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](./story-acceptance-gate-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md) **PASS Soft≠Live **
