## Task workspace — `task-scr-capybara-t02-soft-unit-pagination-gt-1000`

- Story: [`../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft
**Closed:** 2026-12-01T14:55:46Z  
**Wave:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-06 · `task-scr-capybara-t02-soft-unit-pagination-gt-1000`  
**Scaffolded:** 2026-12-01T14:35:05Z  
---

## Task: Soft unit — pagination >1000 Soft

### Цель
Soft unit file `tests/unit/jcut06-postgres-list-pagination.test.js` Present Soft: mock client returns multiple pages totaling >1000 rows Soft; `listActivityPayloads` (and/or debt/advance) returns **all** Soft; filter `{mode, child}` Soft coexistence Soft≠Live.

### Code Facts
- Soft JCUT-01 unit Present: `tests/unit/jcut01-store-first-journal-read-filtered-list.test.js` — no >1000 page Soft
- Soft jcut06 unit: **Absent**

### AC/DoD
- [x] Soft unit jcut06 Present Soft
- [x] Soft >1000 mock rows → full length Soft
- [x] Soft filter mode+child Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `tests/unit/jcut06-postgres-list-pagination.test.js` (create Soft)
- harness/mocks as needed Soft

### Out of scope
- Live Supabase call Soft invent Pass · real 3k-row Live query as Soft AC

### Проверка
`cd capybara && npm test` (jcut06 Soft) Soft≠Live
