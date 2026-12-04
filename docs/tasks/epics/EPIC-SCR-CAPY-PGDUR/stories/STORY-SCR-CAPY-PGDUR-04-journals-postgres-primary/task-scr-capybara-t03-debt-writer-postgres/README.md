## Task workspace — `task-scr-capybara-t03-debt-writer-postgres`

- Story: [`../STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md`](../STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md)
- Prerequisite: PGDUR-01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:44:04Z  
**Wave:** `pkg-000101-20261127-capy-pgdur-04-journals-postgres-primary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-04 · `task-scr-capybara-t03-debt-writer-postgres`  
**Scaffolded:** 2026-11-27T18:38:37Z  
---

## Task: implement — Debt writer → Postgres

### Цель
Debt writer → Postgres primary `debt_journal_entries` + `mode`.

### Code Facts
- `packages/core/src/debt/debtWriter.js` — `journalStore` inject → primary
- `packages/core/src/journals/PostgresJournalStore.js` Present
- Table `debt_journal_entries` Present (PGDUR-01)

### AC/DoD
- [x] AC-P04 (debt): Postgres primary; mode intact
- [x] New writes do not treat NDJSON as sole SoT

### Где менять
- `capybara/packages/core/src/debt/debtWriter.js` · `journals/`

### Out of scope
- MCP · invent columns beyond lock · invent table names · mandatory NDJSON import

### Проверка
New debt writes → Postgres primary · Soft≠Live · acceptance-verification PASS
