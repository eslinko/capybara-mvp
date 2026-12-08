## Task workspace — `task-scr-capybara-t04-daily-reader-store-first-projection`

- Story: [`../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T09:40:48Z
**Wave:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-01 · `task-scr-capybara-t04-daily-reader-store-first-projection`
**Scaffolded:** 2026-11-28T09:13:48Z
---

## Task: implement — Daily reader store-first projection

### Цель
Daily last-payment / actualByDay projection: when `journalStore` Present → store-first; not file SoT.

### Code Facts
- `ndjsonLogReader.actualByDayFromJournal` / `readLastLogDate` **file-only**
- `reconcileEngine.js` consumer Present
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] with store inject: daily last-payment projection reads store payloads
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/daily-payments/ndjsonLogReader.js`
- `packages/core/src/daily-payments/reconcileEngine.js` as needed

### Out of scope
- Railway volume invent · Live evidence (JCUT-05) · invent Live Pass

### Проверка
daily projection from store payloads · Soft≠Live
