## Task workspace — `task-scr-capybara-t01-page-range-list-payloads`

- Story: [`../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-12-01T15:28:04Z
**Wave:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-06 · `task-scr-capybara-t01-page-range-list-payloads`
**Scaffolded:** 2026-12-01T14:35:05Z
---

## Task: implement — Page `_listPayloads`

### Цель
`PostgresJournalStore._listPayloads` pages with `.range` Soft≠Live.

### Code Facts
- `_listPayloads` pages via `.range` Present (`PostgresJournalStore.js`) Soft≠Live
- LIST_PAGE_SIZE=1000 Soft≠Live

### AC/DoD
- [x] `_listPayloads` loops `.range` until short page
- [x] list* APIs unchanged signatures
- [x] filter after full page concat
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/journals/PostgresJournalStore.js`

### Проверка
Soft unit jcut06 · npm **687** Soft≠Live

