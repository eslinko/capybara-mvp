# STORY-SCR-CAPY-JCUT-06 — Postgres journal list pagination (PostgREST cap)

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-06-postgres-list-pagination`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **Status:** 🔵 Todo Soft · Soft≠Live · Soft Execute rolled back Soft `2026-12-01T15:23:13Z` · await OP P3 Soft · ≠ invent Live Pass / REQ-14 Done
- **pkg:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`
- **Scaffolded:** `2026-12-01T14:35:05Z`
- **Deepened:** `2026-12-01T14:35:05Z`

## Scope (pipeline)
Paginate `PostgresJournalStore._listPayloads` Soft; Soft unit >1000 Soft≠Live; Live redeploy proof OOS Soft invent.

## Technical subtasks

| ID | Path | Status |
|----|------|--------|
| t01 | task-scr-capybara-t01-page-range-list-payloads | 🔵 Todo |
| t02 | task-scr-capybara-t02-soft-unit-pagination-gt-1000 | 🔵 Todo |
| t03 | task-scr-capybara-t03-soft-truncate-baseline-honesty | 🔵 Todo |
| t04 | task-scr-capybara-t04-soft-ne-live-redeploy-pointer | 🔵 Todo |

## Acceptance Gate
- [ ] t01–t04 Soft DoD · Soft unit green Soft≠Live · ≠ invent Live Pass / REQ-14 Done
- Gate file: [`story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](./story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md)
