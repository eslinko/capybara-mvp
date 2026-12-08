## Task workspace — `task-scr-capybara-t03-advance-ledger-store-first-read`

- Story: [`../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T09:40:48Z
**Wave:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-01 · `task-scr-capybara-t03-advance-ledger-store-first-read`
**Scaffolded:** 2026-11-28T09:13:48Z
---

## Task: implement — Advance ledger store-first read

### Цель
Advance ledger Action show-class: when `journalStore` Present → store-first events (parallel to debt).

### Code Facts
- `AdvanceLedgerAction.eventsFor` → `readAdvanceEvents(file)` **file-only** (~175–176)
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] with store inject: advance show-class reads store payloads
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/actions/AdvanceLedgerAction.js` (+ advance read seam)

### Out of scope
- NDJSON import (JCUT-03) · RLS (JCUT-04) · invent Live Pass

### Проверка
advance show-class store-first · Soft≠Live
