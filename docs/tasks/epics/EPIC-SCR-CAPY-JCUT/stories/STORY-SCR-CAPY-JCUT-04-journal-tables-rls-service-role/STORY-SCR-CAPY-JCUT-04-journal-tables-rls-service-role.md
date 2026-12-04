# STORY-SCR-CAPY-JCUT-04 — Journal tables RLS service-role

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done Soft (P3 `2026-11-28T10:06:52Z`) · gate PASS Soft · Soft≠Live · Soft residual · await OP P4
- **Parent REQ:** [`../../../../../requirements/14-live-journals-supabase-cutover.md`](../../../../../requirements/14-live-journals-supabase-cutover.md) §2 RLS · AC-J07
- **Architecture:** [`../../../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md`](../../../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md) Q7
- **Depends:** Soft PGDUR-01
- **Blocks:** soft JCUT-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md`
- **Package:** `pkg-000116-20261128-capy-jcut-04-journal-tables-rls-service-role`
- **Scaffolded:** `2026-11-28T10:04:58Z`
- **Lock:** Soft≠Live · AC-J07 · migration RLS Soft · ≠ invent REQ-14 Done / Live Pass / Phase 3 Done · ≠ invent policy SQL as Done · Live → soft JCUT-05

## Scope
- Enable RLS on journal tables; deny anon/authenticated default access; host continues via service_role.
- Git-owned migration under `capybara/supabase/migrations/` (implement wave).
- Soft≠Live: docs alone ≠ Pass.

## Out of scope
- Per-family JWT claim invent · wholesale identity-table RLS redesign beyond journals if not required · invent policy SQL in story prose as Done

## Verified current state (Code Facts)
- Journal tables Present Soft
- Soft Present `20261128100628_jcut04_journal_tables_rls_service_role.sql` Soft≠Live
- Soft ENABLE RLS + REVOKE anon/authenticated + GRANT service_role Soft
- Soft harness jcut04 Soft≠Live
- Live RLS apply / Live Pass / REQ-14 Done: **Absent** → soft JCUT-05

## Acceptance Criteria
- [x] AC-J07 Soft — PASS Soft Soft≠Live
- [x] Migration Present in Git Soft — PASS Soft Soft≠Live ≠ invent REQ-14 Done

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-migration-rls-journal-tables | 🟢 Done Soft |
| t02 | task-scr-capybara-t02-deny-anon-authenticated | 🟢 Done Soft |
| t03 | task-scr-capybara-t03-service-role-host-path-verify | 🟢 Done Soft |

## Validation Gate
- Migration applied Soft≠Live honesty
- Service-role host path still works Soft/Live as evidence allows
- Live Pass coupling → soft JCUT-05
