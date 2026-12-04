# STORY-SCR-CAPY-JCUT-06 — Postgres journal list pagination (PostgREST cap)

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-06-postgres-list-pagination`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`
- **Status:** 🟢 Done Soft (P3 `2026-12-01T15:28:04Z`) · Soft≠Live · Live Pass Absent Soft → JCUT-05 / OP Live Soft · ≠ invent Live Pass / REQ-14 Done Soft
- **pkg:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`
- **Scaffolded:** `2026-12-01T14:35:05Z`
- **Closed (P3):** `2026-12-01T15:28:04Z`
- **Lock:** Soft≠Live · Soft unit Soft ≠ invent Live Pass / REQ-14 Done Soft
- **P5:** scaffold t05 Soft `2026-12-01T15:31:08Z` Soft · `run_mode=capyjcut06_audit_followup` Soft
- **P6:** F-DOC-01 CLOSED Soft `2026-12-01T15:32:32Z` Soft · OPEN TASKED=empty Soft Soft≠Live Soft

## Scope (pipeline)
Paginate `PostgresJournalStore._listPayloads` Soft; Soft unit >1000 Soft≠Live; Live redeploy proof OOS Soft invent.

## Verified current state (Code Facts)
- Soft `_listPayloads` pages via `.range` Soft Present Soft Soft≠Live Soft
- Soft unit Soft `tests/unit/jcut06-postgres-list-pagination.test.js` Soft Present Soft Soft≠Live Soft
- Soft npm Soft **687** Soft Soft≠Live Soft
- Live Pass / REQ-14 Done Soft: **Absent Soft** Soft≠Live Soft → JCUT-05 / OP Live Soft

## Technical subtasks

| ID | Path | Status |
|----|------|--------|
| t01 | task-scr-capybara-t01-page-range-list-payloads | 🟢 Done Soft |
| t02 | task-scr-capybara-t02-soft-unit-pagination-gt-1000 | 🟢 Done Soft |
| t03 | task-scr-capybara-t03-soft-truncate-baseline-honesty | 🟢 Done Soft |
| t04 | task-scr-capybara-t04-soft-ne-live-redeploy-pointer | 🟢 Done Soft |
| t05 | task-scr-capybara-t05-bullrun-jcut06-ssot-sync | 🟢 Done Soft (P6 F-DOC-01 Soft `2026-12-01T15:32:32Z`) |

## Acceptance Gate
- [x] t01–t04 Soft DoD · Soft unit green Soft≠Live · ≠ invent Live Pass / REQ-14 Done Soft
- Gate file: [`story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](./story-acceptance-gate-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md) **PASS Soft Soft≠Live Soft**
