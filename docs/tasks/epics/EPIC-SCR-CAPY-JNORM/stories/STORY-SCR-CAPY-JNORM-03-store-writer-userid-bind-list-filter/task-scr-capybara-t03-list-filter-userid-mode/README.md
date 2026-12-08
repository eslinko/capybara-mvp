## Task workspace — `task-scr-capybara-t03-list-filter-userid-mode`

- Story: [`../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Wave:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-03 · `task-scr-capybara-t03-list-filter-userid-mode`
**Scaffolded:** `2026-12-05T09:24:14Z`
---

## Task: list-filter-userid-mode Soft≠Live

### Purpose
List / filter by `user_id` + `mode` Soft≠Live (not solely payload child) Soft≠Live · arch 01 read path · AC-N07.

### Code Facts
- Filter JS Soft≠Live: `packages/core/src/journals/journalListFilter.js` L19–28 (`payload.child` ?? `payload.wallet`) Soft≠Live
- Store Soft≠Live: `packages/core/src/journals/PostgresJournalStore.js` Soft≠Live
- Arch Soft≠Live: `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md` Soft≠Live

### AC/DoD
- [x] DoD Soft≠Live · list / filter by `user_id` + `mode` Soft≠Live
- [x] Soft≠Live · ≠ invent Live MCP Pass / REQ-16 Done

### Where to change
- `packages/core/src/journals/journalListFilter.js` Soft≠Live
- `packages/core/src/journals/PostgresJournalStore.js` Soft≠Live

### Verification
list Soft≠Live · filter Soft≠Live · ≠ invent Live MCP Pass Soft≠Live
