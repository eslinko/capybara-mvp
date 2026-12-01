## Task workspace — `task-scr-capybara-t03-soft-truncate-baseline-honesty`

- Story: [`../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md`](../STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done Soft
**Closed:** 2026-12-01T14:55:46Z  
**Wave:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-06 · `task-scr-capybara-t03-soft-truncate-baseline-honesty`  
**Scaffolded:** 2026-12-01T14:35:05Z  
---

## Task: Soft honesty — single-page truncate ≠ paged Soft

### Цель
Close JCUT-01 Soft residual honesty Soft: Soft unit (same jcut06 file or sibling) shows that a **single** unpaged `select('*')` capped at 1000 Soft **differs** from paged `_listPayloads` Soft when total >1000 Soft. Documents why Live Tristan `lastLogDate` collapsed to `2026-07-18` Soft≠Live (evidence pointer, not invent Live Pass).

### Code Facts
- Soft JCUT-01 backlog residual: filter after `select('*')` Soft — pagination Absent Soft
- Soft incident: SQL sim `LIMIT 1000` Tristan last day `2026-07-18` vs full `2026-11-11` Soft evidence for plan Soft≠Live

### AC/DoD
- [x] Soft unit asserts truncated baseline length/max-date ≠ paged Soft when >1000 Soft
- [x] Soft comment/doc pointer to JCUT-01 residual + incident Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `tests/unit/jcut06-postgres-list-pagination.test.js` Soft

### Out of scope
- Live SQL as Soft AC invent · rewriting `readLastLogDate`

### Проверка
Soft unit assertion Soft≠Live
