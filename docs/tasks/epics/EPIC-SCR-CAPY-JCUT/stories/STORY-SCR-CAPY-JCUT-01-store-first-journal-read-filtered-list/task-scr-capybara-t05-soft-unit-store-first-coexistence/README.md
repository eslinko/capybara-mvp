## Task workspace — `task-scr-capybara-t05-soft-unit-store-first-coexistence`

- Story: [`../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft
**Closed:** 2026-11-28T09:40:48Z  
**Wave:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-01 · `task-scr-capybara-t05-soft-unit-store-first-coexistence`  
**Scaffolded:** 2026-11-28T09:13:48Z  
---

## Task: test — Soft unit store-first + coexistence Soft≠Live

### Цель
Soft harness: with store inject → store reads Soft; without store → file/memory path unchanged Soft coexistence Soft. Soft unit green Soft≠Live ≠ invent REQ-14 Done Soft.

### Code Facts
- Soft unit harness for JCUT-01 store-first **Absent** until P3 Soft
- Soft≠Live · Live Pass → JCUT-05 · ≠ invent REQ-14 Done / Phase 3 Done

### AC/DoD
- [x] Soft without store in unit: file/memory path unchanged Soft coexistence
- [x] Soft unit green Soft; Soft≠Live ≠ invent REQ-14 Done

### Где менять
- Soft unit under `capybara/tests/unit/` (or profile test zone Soft)

### Out of scope
- Invent Live Pass · claim Phase 3 Done · Host/CLI/MCP inject (JCUT-02)

### Проверка
`cd capybara && npm test` green Soft · Soft≠Live
