## Task workspace — `task-scr-capybara-t02-source-map-three-tables`

- Story: [`../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md`](../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:01:45Z
**Wave:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-03 · `task-scr-capybara-t02-source-map-three-tables`
**Scaffolded:** 2026-11-28T09:57:11Z
---

## Task: implement — Source map three journal tables

### Цель
Map wallet NDJSON → `activity_journal_entries`; debt/advance dirs → own tables; preserve `mode` (Q5).

### Code Facts
- `discoverImportSources` + `runImportJournals` map activity/debt/advance + mode
- `PostgresJournalStore.appendActivity/Debt/Advance` Present
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] AC-J01 three tables with mode
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/journals/importJournalsRunner.js`

### Out of scope
- membership/proof import
- REQ-15

### Проверка
map three tables Soft≠Live · jcut03 t02 · npm 660
