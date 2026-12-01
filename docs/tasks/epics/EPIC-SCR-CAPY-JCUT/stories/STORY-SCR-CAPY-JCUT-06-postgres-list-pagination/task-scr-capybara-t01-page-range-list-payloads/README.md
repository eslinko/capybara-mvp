## Task workspace — `task-scr-capybara-t01-page-range-list-payloads`

- Story: [`../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft
**Closed:** 2026-12-01T14:55:46Z  
**Wave:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-06 · `task-scr-capybara-t01-page-range-list-payloads`  
**Scaffolded:** 2026-12-01T14:35:05Z  
---

## Task: implement — Page `_listPayloads` Soft

### Цель
`PostgresJournalStore._listPayloads` must not silently truncate at PostgREST ~1000 Soft. Page with `.range(offset, offset+PAGE-1)`, `PAGE ≤ 1000`, until short page Soft. Keep in-process `matchJournalListFilter` Soft.

### Code Facts
- Soft `_listPayloads` = single `this._client.from(table).select('*')` — [`PostgresJournalStore.js`](../../../../../../../packages/core/src/journals/PostgresJournalStore.js) ~98–111 — **no** `.range`
- Soft consumers: `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` → same helper Soft
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] Soft `_listPayloads` loops `.range` until `data.length < PAGE` Soft
- [x] Soft list* APIs unchanged signatures Soft
- [x] Soft filter after full page concat Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/journals/PostgresJournalStore.js` (`_listPayloads` only Soft)

### Out of scope
- Server-side `.eq` pushdown · MemoryJournalStore rewrite · Live redeploy invent Pass

### Проверка
Soft code review + Soft unit t02 Soft≠Live
