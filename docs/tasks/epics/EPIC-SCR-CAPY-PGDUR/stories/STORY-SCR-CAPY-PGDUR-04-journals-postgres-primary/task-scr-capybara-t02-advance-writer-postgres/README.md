## Task workspace — `task-scr-capybara-t02-advance-writer-postgres`

- Story: [`../STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md`](../STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md)
- Prerequisite: PGDUR-01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:44:04Z  
**Wave:** `pkg-000101-20261127-capy-pgdur-04-journals-postgres-primary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-04 · `task-scr-capybara-t02-advance-writer-postgres`  
**Scaffolded:** 2026-11-27T18:38:37Z  
---

## Task: implement — Advance writer → Postgres

### Цель
Advance writer → Postgres primary `advance_journal_entries` + `mode`.

### Code Facts
- `packages/core/src/advance/advanceWriter.js` — `journalStore` inject → primary
- `packages/core/src/journals/PostgresJournalStore.js` Present
- Table `advance_journal_entries` Present (PGDUR-01)

### AC/DoD
- [x] AC-P04 (advance): Postgres primary; mode intact
- [x] New writes do not treat NDJSON as sole SoT

### Где менять
- `capybara/packages/core/src/advance/advanceWriter.js` · `journals/`

### Out of scope
- Dual-write-as-goal invent · Express API · MCP · activity/debt bodies

### Проверка
New advance writes → Postgres primary · Soft≠Live · acceptance-verification PASS
