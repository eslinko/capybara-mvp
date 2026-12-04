# STORY-SCR-CAPY-JCUT-04 — Journal tables RLS service-role

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done Soft (P3 `2026-11-28T10:06:52Z`) · gate PASS Soft · Soft≠Live · Soft residual · await OP P4
- **Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) §2 RLS · AC-J07
- **Architecture:** [`../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md`](../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md) Q7
- **Depends:** Soft PGDUR-01
- **Blocks:** soft JCUT-05
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:05:35Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present; RLS migration Absent
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role/`](../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role/) · pkg-000116
- **Scaffolded (PLAN_APPLY):** `2026-11-28T10:04:58Z`
- **P3 Done Soft:** `2026-11-28T10:06:52Z` · npm 664 · Soft residual Live RLS apply→soft JCUT-05

## Scope
- Enable RLS on journal tables; deny anon/authenticated default access; host continues via service_role.
- Git-owned migration under `capybara/supabase/migrations/` Soft Present.
- Soft≠Live: docs alone ≠ Pass · Live RLS apply ≠ invent Soft.

## Out of scope
- Per-family JWT claim invent · wholesale identity-table RLS redesign beyond journals if not required · invent policy SQL in story prose as Done

## Verified current state
- Soft Present `20261128100628_jcut04_journal_tables_rls_service_role.sql` Soft≠Live
- Soft ENABLE RLS + REVOKE anon/authenticated + GRANT service_role Soft
- Live RLS apply / Live Pass: **Absent** → soft JCUT-05
- Host service-role compose Soft Present Soft≠Live

## Acceptance Criteria
- [x] AC-J07 Soft — **PASS Soft** Soft≠Live
- [x] Migration Present in Git Soft — **PASS Soft** Soft≠Live ≠ invent REQ-14 Done

## Technical solution

1. **Git migration (Q7):** new migration under `capybara/supabase/migrations/` — ENABLE RLS on three journal tables.
2. **Deny default:** anon/authenticated cannot R/W journal rows (fail-closed open-table posture).
3. **Host path:** continue service_role client; Soft/Live verify host still reads/writes via service_role (AC-J07).
4. Soft≠Live: migration docs ≠ invent Live Pass / REQ-14 Done.

## Точки в коде
- `capybara/supabase/migrations/` (new migration — **Absent**)
- Existing tables: `supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql`
- Host Supabase client env (service role)
- Arch: [`../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md`](../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md) Q7

## Dependencies
Soft: PGDUR-01

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | migration-rls-journal-tables | New migration RLS on 3 journal tables. **Arch:** [`03-…`](../../../architecture/14-live-journals-supabase-cutover/03-runtime-packaging-rls-verify-residual.md) Q7 |
| t02 | deny-anon-authenticated | Default deny anon/authenticated R/W. **Arch:** 03 Q7 |
| t03 | service-role-host-path-verify | Soft/Live check host service_role still works. **Arch:** 03 Q7 |

## Validation Gate
- Migration applied Soft≠Live honesty
- Service-role host path still works Soft/Live as evidence allows
- Live Pass coupling → soft JCUT-05
