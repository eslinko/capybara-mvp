## Task workspace — `task-scr-capybara-t04-daily-reader-store-first-projection`

- Story: [`../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md`](../STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft
**Closed:** 2026-11-28T09:40:48Z  
**Wave:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-01 · `task-scr-capybara-t04-daily-reader-store-first-projection`  
**Scaffolded:** 2026-11-28T09:13:48Z  
---

## Task: implement — Daily reader store-first projection Soft

### Цель
Daily last-payment / actualByDay projection: when `journalStore` Present → store-first Soft; not file SoT Soft.

### Code Facts
- Soft `ndjsonLogReader.actualByDayFromJournal` / `readLastLogDate` **file-only** Soft
- Soft `reconcileEngine.js` consumer Present Soft
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] Soft with store inject: daily last-payment projection reads store payloads Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/daily-payments/ndjsonLogReader.js`
- `packages/core/src/daily-payments/reconcileEngine.js` as needed Soft

### Out of scope
- Railway volume invent · Live evidence (JCUT-05) · invent Live Pass

### Проверка
Soft daily projection from store payloads Soft · Soft≠Live
