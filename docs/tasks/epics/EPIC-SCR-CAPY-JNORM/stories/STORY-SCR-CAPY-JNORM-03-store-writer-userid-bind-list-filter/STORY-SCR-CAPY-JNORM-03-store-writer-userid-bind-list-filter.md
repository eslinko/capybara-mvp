# STORY-SCR-CAPY-JNORM-03 — Store/writer user_id bind + list filter

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter`
- **source:** `backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`
- **Status:** 🟢 Done Soft≠Live
- **pkg:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter`
- **Scaffolded:** `2026-12-05T09:24:14Z`
- **Closed:** `2026-12-05T09:36:16Z` Soft≠Live · Live MCP residual → JNORM-05
- **Skill:** javascript-pro
- **Lock:** Soft≠Live · ≠ invent Live MCP Pass / REQ-16 Done · Live MCP / cutover Pass → REQ-14/15 · JNORM-05

## Scope
- `PostgresJournalStore` append/list use normalized columns; filter by `user_id` (+ `mode`).
- Actions 2/4/6/7 writers: external `CAPYBARA_WALLET` / `wallet` **name** unchanged; internal name→address→membership→`user_id`/`family_id`.
- FailClosed if bind context / `user_id` missing on write (`gfl_reality` durable path).

## Out of scope
- Change MCP arg to address-only · remigrate CLI · MCP confirm (REQ-15) · invent DualAuth · Live Pass

## Acceptance Criteria
- [x] AC-N07: bind + list by `user_id`; FailClosed without bind Soft≠Live
- [x] Soft≠Live ≠ invent Live MCP Pass / REQ-16 Done Soft≠Live · Live MCP residual → JNORM-05

## Technical subtasks

| ID | Path | Status |
|---------|-----------|-------------|
| t01 | task-scr-capybara-t01-membership-lookup-by-wallet-name | 🟢 Done Soft≠Live |
| t02 | task-scr-capybara-t02-store-append-columnar-bind-failclosed | 🟢 Done Soft≠Live |
| t03 | task-scr-capybara-t03-list-filter-userid-mode | 🟢 Done Soft≠Live |
| t04 | task-scr-capybara-t04-debt-writer-column-bind | 🟢 Done Soft≠Live |
| t05 | task-scr-capybara-t05-advance-writer-column-bind | 🟢 Done Soft≠Live |
| t06 | task-scr-capybara-t06-activity-writer-column-bind | 🟢 Done Soft≠Live |
| t07 | task-scr-capybara-t07-soft-unit-missing-bind-failclosed | 🟢 Done Soft≠Live |

## Acceptance Gate
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](./story-acceptance-gate-STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) **PASS Soft≠Live ** · Live MCP residual → JNORM-05
