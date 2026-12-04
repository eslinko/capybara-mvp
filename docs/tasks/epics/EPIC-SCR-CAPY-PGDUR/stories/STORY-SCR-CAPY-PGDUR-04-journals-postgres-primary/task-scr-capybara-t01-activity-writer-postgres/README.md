## Task workspace — `task-scr-capybara-t01-activity-writer-postgres`

- Story: [`../STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md`](../STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md)
- Prerequisite: PGDUR-01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:44:04Z  
**Wave:** `pkg-000101-20261127-capy-pgdur-04-journals-postgres-primary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-04 · `task-scr-capybara-t01-activity-writer-postgres`  
**Scaffolded:** 2026-11-27T18:38:37Z  
---

## Task: implement — Activity writer → Postgres

### Цель
Activity writer seam → Postgres primary `activity_journal_entries` + `mode` ∈ {`mock`,`gfl_reality`}.

### Code Facts
- `packages/core/src/journals/` Present (PostgresJournalStore · MemoryJournalStore)
- `packages/core/src/daily-payments/ndjsonLogWriter.js` — `journalStore` inject → primary
- Table `activity_journal_entries` Present (PGDUR-01 Soft≠Live)

### AC/DoD
- [x] AC-P04 (activity): Postgres primary; mode intact
- [x] New writes do not treat NDJSON as sole SoT

### Где менять
- `capybara/packages/core/src/journals/` · `daily-payments/ndjsonLogWriter.js`

### Out of scope
- Mandatory NDJSON import · invent table names · Mongo · advance/debt (t02/t03) · residual honesty docs (t04)

### Проверка
New activity writes → Postgres primary · Soft≠Live · acceptance-verification PASS
