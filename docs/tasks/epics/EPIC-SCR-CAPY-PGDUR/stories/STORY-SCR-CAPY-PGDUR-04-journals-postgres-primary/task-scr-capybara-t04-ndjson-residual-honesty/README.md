## Task workspace — `task-scr-capybara-t04-ndjson-residual-honesty`

- Story: [`../STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md`](../STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md)
- Prerequisite: PGDUR-01 · t01–t03 soft

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:44:04Z  
**Wave:** `pkg-000101-20261127-capy-pgdur-04-journals-postgres-primary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-04 · `task-scr-capybara-t04-ndjson-residual-honesty`  
**Scaffolded:** 2026-11-27T18:38:37Z  
---

## Task: implement — NDJSON residual honesty

### Цель
NDJSON files = archive residual; bulk import **not** Accept gate; docs alone ≠ Done. Soft≠Live · live read → PGDUR-05.

### Code Facts
- NDJSON under `logs/capybara/` Present as as-is archive residual when `journalStore` Present
- Dual-write-as-goal **not** required (story)
- Manual: `docs/manuals/PGDUR-JOURNALS-NDJSON-RESIDUAL.md`

### AC/DoD
- [x] Docs alone ≠ Done
- [x] Unit for writer seam honesty Soft≠Live; live read proof → PGDUR-05

### Где менять
- docs/manual residual + unit honesty Soft≠Live

### Out of scope
- Invent Live Pass · claim REQ-12 Done · mandatory historical NDJSON import

### Проверка
Unit/docs honesty · Soft≠Live · acceptance-verification PASS
