# STORY-SCR-CAPY-JCUT-06 — Postgres journal list pagination (PostgREST cap)

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-06-postgres-list-pagination`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **Status:** 🟢 Done Soft (P3 `2026-12-01T14:55:46Z`) Soft≠Live Soft residual Live
- **pkg:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`
- **Scaffolded:** `2026-12-01T14:35:05Z`
- **Deepened:** `2026-12-01T14:35:05Z`

## Scope (pipeline)
Paginate `PostgresJournalStore._listPayloads` Soft; Soft unit >1000 Soft≠Live; Live redeploy proof OOS Soft invent.

## Technical subtasks

| ID | Path | Status |
|----|------|--------|
| t01 | task-scr-capybara-t01-page-range-list-payloads | 🟢 Done Soft |
| t02 | task-scr-capybara-t02-soft-unit-pagination-gt-1000 | 🟢 Done Soft |
| t03 | task-scr-capybara-t03-soft-truncate-baseline-honesty | 🟢 Done Soft |
| t04 | task-scr-capybara-t04-soft-ne-live-redeploy-pointer | 🟢 Done Soft |

## Acceptance Gate
- [x] t01–t04 Soft DoD · Soft unit green Soft≠Live · npm 686 Soft · ≠ invent Live Pass / REQ-14 Done
- Gate file: [`story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](./story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md)
