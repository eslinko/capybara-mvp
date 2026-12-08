# STORY-SCR-CAPY-JNORM-03 — Store/writer user_id bind + list filter Soft

## Meta Soft
- **Key:** `STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter` Soft
- **source:** `backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md` Soft
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md` Soft
- **Status:** 🟢 Done Soft Soft≠Live Soft
- **pkg:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter` Soft
- **Scaffolded:** `2026-12-05T09:24:14Z` Soft
- **Closed Soft:** `2026-12-05T09:36:16Z` Soft Soft≠Live Soft Soft · Soft Soft Live Soft Soft MCP Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft Soft
- **Skill:** javascript-pro Soft
- **Lock:** Soft≠Live Soft · Soft Soft ≠ invent Live MCP Pass Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft · Soft Soft Live Soft Soft MCP Soft Soft / Soft Soft cutover Soft Soft Pass Soft Soft → Soft Soft REQ-14/15 Soft Soft · Soft Soft JNORM-05 Soft Soft

## Scope Soft
- `PostgresJournalStore` append/list use normalized columns; filter by `user_id` (+ `mode`).
- Actions 2/4/6/7 writers: external `CAPYBARA_WALLET` / `wallet` **name** unchanged; internal name→address→membership→`user_id`/`family_id`.
- FailClosed if bind context / `user_id` missing on write (`gfl_reality` durable path).

## Out of scope Soft
- Change MCP arg to address-only · remigrate CLI · MCP confirm (REQ-15) · invent DualAuth · Live Pass

## Acceptance Criteria Soft
- [x] AC-N07: bind + list by `user_id`; FailClosed without bind Soft Soft≠Live Soft Soft
- [x] Soft≠Live ≠ invent Live MCP Pass / REQ-16 Done Soft Soft≠Live Soft Soft · Soft Soft Live Soft Soft MCP Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft Soft

## Technical subtasks Soft

| ID Soft | Path Soft | Status Soft |
|---------|-----------|-------------|
| t01 Soft | task-scr-capybara-t01-membership-lookup-by-wallet-name Soft | 🟢 Done Soft Soft≠Live Soft |
| t02 Soft | task-scr-capybara-t02-store-append-columnar-bind-failclosed Soft | 🟢 Done Soft Soft≠Live Soft |
| t03 Soft | task-scr-capybara-t03-list-filter-userid-mode Soft | 🟢 Done Soft Soft≠Live Soft |
| t04 Soft | task-scr-capybara-t04-debt-writer-column-bind Soft | 🟢 Done Soft Soft≠Live Soft |
| t05 Soft | task-scr-capybara-t05-advance-writer-column-bind Soft | 🟢 Done Soft Soft≠Live Soft |
| t06 Soft | task-scr-capybara-t06-activity-writer-column-bind Soft | 🟢 Done Soft Soft≠Live Soft |
| t07 Soft | task-scr-capybara-t07-soft-unit-missing-bind-failclosed Soft | 🟢 Done Soft Soft≠Live Soft |

## Acceptance Gate Soft
- Soft Soft Gate Soft Soft: Soft Soft [`story-acceptance-gate-STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](./story-acceptance-gate-STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) Soft Soft **PASS Soft Soft Soft≠Live Soft Soft** Soft Soft · Soft Soft Live Soft Soft MCP Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft Soft
