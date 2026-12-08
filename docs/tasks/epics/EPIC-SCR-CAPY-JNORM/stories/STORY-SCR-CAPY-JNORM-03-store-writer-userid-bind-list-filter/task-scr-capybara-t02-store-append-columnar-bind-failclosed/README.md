## Task workspace — `task-scr-capybara-t02-store-append-columnar-bind-failclosed`

- Story: [`../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](../STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done Soft≠Live
**Wave:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JNORM-03 · `task-scr-capybara-t02-store-append-columnar-bind-failclosed`
**Scaffolded:** `2026-12-05T09:24:14Z`
---

## Task: store-append-columnar-bind-failclosed Soft≠Live

### Purpose
`PostgresJournalStore` append columnar fields Soft≠Live; FailClosed without bind Soft≠Live (AC-N07 · arch 01).

### Code Facts
- Append blob only Soft≠Live: `packages/core/src/journals/PostgresJournalStore.js` L150–154 (`id` / `mode` / `payload`) Soft≠Live
- Compose FailClosed Soft≠Live: `packages/core/src/journals/composeJournalStore.js` Soft≠Live
- Arch Soft≠Live: `capybara/docs/architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md` Soft≠Live

### AC/DoD
- [x] DoD Soft≠Live · append columns Soft≠Live · FailClosed without bind Soft≠Live
- [x] Soft≠Live · ≠ invent Live MCP Pass / REQ-16 Done

### Where to change
- `packages/core/src/journals/PostgresJournalStore.js` Soft≠Live
- `packages/core/src/journals/composeJournalStore.js` Soft≠Live

### Verification
append Soft≠Live · FailClosed Soft≠Live · ≠ invent Live MCP Pass Soft≠Live
