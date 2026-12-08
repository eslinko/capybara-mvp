# STORY-SCR-CAPY-JNORM-01 — ALTER journal columns + indexes Soft

## Meta Soft
- **Key:** `STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes` Soft
- **source:** `backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md` Soft
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md` Soft
- **Status:** 🟢 Done Soft Soft≠Live Soft (P3 Soft `2026-12-04T15:42:56Z` Soft · gate Soft PASS Soft Soft≠Live Soft · Live Soft apply Soft Absent Soft residual Soft) Soft Soft≠Live Soft · ≠ invent Live Pass / REQ-16 Done Soft
- **pkg:** `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes` Soft
- **Scaffolded:** `2026-12-04T15:40:00Z` Soft
- **Closed:** `2026-12-04T15:42:56Z` Soft
- **Skill:** javascript-pro Soft
- **Lock:** Soft≠Live Soft · Soft migration Soft Present Soft ≠ invent Live Pass Soft

## Scope Soft
ALTER Soft three Soft journal Soft tables Soft in place Soft Soft≠Live Soft · columns Soft + indexes Soft Soft. Dual-write Soft forever Soft forbidden Soft Soft. Remigrate Soft / store Soft bind Soft / DROP Soft `payload` Soft → later Soft stories Soft Soft.

## Verified current state Soft (Code Facts Soft)
- Soft blob Soft DDL Soft Present Soft: Soft `capybara/supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql` Soft Soft≠Live Soft
- Soft REQ-16 Soft migration Soft Present Soft Soft≠Live Soft: Soft `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` Soft Soft≠Live Soft
- Soft Soft≠Live Soft Soft: Soft Soft Git Soft Soft Present Soft Soft ≠ Soft invent Soft Live Soft Pass Soft Soft / Soft REQ-16 Soft Done Soft Soft

## Technical subtasks Soft

| ID Soft | Path Soft | Status Soft |
|---------|-----------|-------------|
| t01 Soft | task-scr-capybara-t01-alter-common-columns Soft | 🟢 Done Soft Soft≠Live Soft |
| t02 Soft | task-scr-capybara-t02-alter-debt-advance-flat Soft | 🟢 Done Soft Soft≠Live Soft |
| t03 Soft | task-scr-capybara-t03-alter-activity-shared-attrs Soft | 🟢 Done Soft Soft≠Live Soft |
| t04 Soft | task-scr-capybara-t04-indexes-family-user-time-mode-type Soft | 🟢 Done Soft Soft≠Live Soft |
| t05 Soft | task-scr-capybara-t05-migration-git-path-soft-ne-live Soft | 🟢 Done Soft Soft≠Live Soft |

## Acceptance Gate Soft
- [x] t01–t05 Soft DoD Soft Soft≠Live Soft · ≠ invent Live Pass Soft
- Gate Soft: [`story-acceptance-gate-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](./story-acceptance-gate-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md) Soft **PASS Soft Soft≠Live Soft** Soft
