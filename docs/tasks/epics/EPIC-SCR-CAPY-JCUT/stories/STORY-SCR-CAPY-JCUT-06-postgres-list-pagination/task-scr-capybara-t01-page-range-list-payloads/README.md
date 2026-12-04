## Task workspace — `task-scr-capybara-t01-page-range-list-payloads`

- Story: [`../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-12-01T15:28:04Z  
**Wave:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-06 · `task-scr-capybara-t01-page-range-list-payloads`  
**Scaffolded:** 2026-12-01T14:35:05Z  
---

## Task: implement — Page `_listPayloads` Soft

### Цель
`PostgresJournalStore._listPayloads` pages with `.range` Soft≠Live Soft.

### Code Facts
- Soft `_listPayloads` pages via `.range` Soft Present Soft (`PostgresJournalStore.js`) Soft≠Live Soft
- Soft LIST_PAGE_SIZE=1000 Soft Soft≠Live Soft

### AC/DoD
- [x] Soft `_listPayloads` loops `.range` until short page Soft
- [x] Soft list* APIs unchanged signatures Soft
- [x] Soft filter after full page concat Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/journals/PostgresJournalStore.js` Soft

### Проверка
Soft unit jcut06 Soft · npm Soft **687** Soft≠Live Soft

