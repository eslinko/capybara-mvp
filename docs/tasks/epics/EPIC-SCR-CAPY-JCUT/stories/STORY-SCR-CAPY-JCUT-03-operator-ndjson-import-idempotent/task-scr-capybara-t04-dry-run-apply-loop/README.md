## Task workspace — `task-scr-capybara-t04-dry-run-apply-loop`

- Story: [`../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md`](../STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-11-28T10:01:45Z  
**Wave:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-03 · `task-scr-capybara-t04-dry-run-apply-loop`  
**Scaffolded:** 2026-11-28T09:57:11Z  
---

## Task: implement — Dry-run + apply loop Soft

### Цель
Dry-run reports counts without write Soft; apply then second apply no dup SoT rows Soft (Q2·Q8).

### Code Facts
- Soft Present `runImportJournals` dry-run / apply + `EJOURNAL_DUPLICATE` skip Soft
- Soft Postgres duplicate → `EJOURNAL_DUPLICATE` Soft
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] Dry-run counts without write Soft
- [x] Apply then second apply no dup Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/journals/importJournalsRunner.js` Soft
- `packages/core/src/journals/PostgresJournalStore.js` Soft (dup map)

### Out of scope
- bake NDJSON into image
- MCP bulk

### Проверка
Soft dry-run + apply Soft≠Live · jcut03 t04 · npm 660
