# STORY-SCR-CAPY-JCUT-06 — Postgres journal list pagination (PostgREST cap)

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-06-postgres-list-pagination`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **Status:** 🔵 Todo Soft≠Live · Execute rolled back Soft≠Live · await OP P3 Soft≠Live · Live Pass Absent → JCUT-05 · ≠ invent Live Pass / REQ-14 Done
- **pkg:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`
- **Scaffolded:** `2026-12-01T14:35:05Z`
- **History:** P3 stamp `2026-12-01T15:28:04Z` Soft≠Live · Execute rollback Soft≠Live · package INDEX SSOT = Todo Soft≠Live
- **Lock:** Soft≠Live · Soft unit ≠ invent Live Pass / REQ-14 Done · pagination ≠ invent columns-primary Soft≠Live
- **P5:** scaffold t05 `2026-12-01T15:31:08Z` · `run_mode=capyjcut06_audit_followup`
- **P6:** F-DOC-01 CLOSED `2026-12-01T15:32:32Z` Soft≠Live

## Scope (pipeline)
Paginate `PostgresJournalStore._listPayloads`; Soft unit >1000 Soft≠Live; Live redeploy proof OOS invent.

## Verified current state (Code Facts)
- `_listPayloads` pages via `.range` Present Soft≠Live (code on disk Soft≠Live; story Status Todo Soft≠Live await OP Confirm Soft≠Live)
- Soft unit `tests/unit/jcut06-postgres-list-pagination.test.js` Present Soft≠Live
- npm **687** Soft≠Live
- Live Pass / REQ-14 Done: **Absent ** Soft≠Live → JCUT-05 / OP Live
- Pagination completeness ≠ G-READ / columns-primary Soft≠Live — soft **JNORM-11** Soft≠Live · backlog Verified SSOT

## Technical subtasks

| ID | Path | Status |
|----|------|--------|
| t01 | task-scr-capybara-t01-page-range-list-payloads | 🟢 Done |
| t02 | task-scr-capybara-t02-soft-unit-pagination-gt-1000 | 🟢 Done |
| t03 | task-scr-capybara-t03-soft-truncate-baseline-honesty | 🟢 Done |
| t04 | task-scr-capybara-t04-soft-ne-live-redeploy-pointer | 🟢 Done |
| t05 | task-scr-capybara-t05-bullrun-jcut06-ssot-sync | 🟢 Done (P6 F-DOC-01 `2026-12-01T15:32:32Z`) |

## Acceptance Gate
- [x] t01–t04 DoD · Soft unit green Soft≠Live · ≠ invent Live Pass / REQ-14 Done
- Gate file: [`story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](./story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md) **PASS Soft≠Live **
