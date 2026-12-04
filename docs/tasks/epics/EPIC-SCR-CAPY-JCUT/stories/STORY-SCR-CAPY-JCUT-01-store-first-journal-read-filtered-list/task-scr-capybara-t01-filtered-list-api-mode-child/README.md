## Task workspace — `task-scr-capybara-t01-filtered-list-api-mode-child`

- Story: [`../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft
**Closed:** 2026-11-28T09:40:48Z  
**Wave:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-01 · `task-scr-capybara-t01-filtered-list-api-mode-child`  
**Scaffolded:** 2026-11-28T09:13:48Z  
---

## Task: implement — Filtered list API Soft (mode + child)

### Цель
Filtered list on journal store (mode + child from payload) for debt/advance/(activity as needed) — Postgres primary path Soft (U2). Not download-all forever as Accept design Soft.

### Code Facts
- Soft `PostgresJournalStore.listDebtPayloads` / `listAdvancePayloads` = **full select** Soft (`packages/core/src/journals/PostgresJournalStore.js` ~58–84)
- Memory Soft helpers Present (`MemoryJournalStore`) · Activity Postgres filtered list Unknown/as-needed Soft
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] Soft filtered list API Present Soft for debt/advance/(activity as needed) by mode + child
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/journals/PostgresJournalStore.js`
- `packages/core/src/journals/MemoryJournalStore.js` (+ seam)

### Out of scope
- Host/CLI/MCP inject (JCUT-02) · invent Live Pass · download-all forever as Accept

### Проверка
Soft filtered list by mode+child Soft · Soft≠Live
