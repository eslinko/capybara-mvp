## Task workspace — `task-scr-capybara-t01-filtered-list-api-mode-child`

- Story: [`../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T09:40:48Z
**Wave:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-01 · `task-scr-capybara-t01-filtered-list-api-mode-child`
**Scaffolded:** 2026-11-28T09:13:48Z
---

## Task: implement — Filtered list API (mode + child)

### Цель
Filtered list on journal store (mode + child from payload) for debt/advance/(activity as needed) — Postgres primary path (U2). Not download-all forever as Accept design.

### Code Facts
- `PostgresJournalStore.listDebtPayloads` / `listAdvancePayloads` = **full select** (`packages/core/src/journals/PostgresJournalStore.js` ~58–84)
- Memory helpers Present (`MemoryJournalStore`) · Activity Postgres filtered list Unknown/as-needed
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] filtered list API Present for debt/advance/(activity as needed) by mode + child
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/journals/PostgresJournalStore.js`
- `packages/core/src/journals/MemoryJournalStore.js` (+ seam)

### Out of scope
- Host/CLI/MCP inject (JCUT-02) · invent Live Pass · download-all forever as Accept

### Проверка
filtered list by mode+child · Soft≠Live
