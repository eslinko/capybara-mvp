## Task workspace — `task-scr-capybara-t04-apply-existing-supabase-project`

- Story: [`../STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md`](../STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md)
- Prerequisite: Soft≠Live · REQ-09 Auth project family

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done · P4 **Pass** (VAL 2026-11-27) · Live apply Residual Soft≠Live  
**Closed:** 2026-11-27T17:55:15Z  
**Wave:** `pkg-000098-20261127-capy-pgdur-01-git-migrations-schema`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-01 · `task-scr-capybara-t04-apply-existing-supabase-project`  
**Scaffolded:** 2026-11-27T17:52:09Z  
---

## Task: implement — Apply existing Supabase project

### Цель
Document apply seam to **existing** Supabase project family (same as Auth / REQ-09). Do **not** invent a new project. Soft≠Live: docs/migrations alone ≠ REQ-12 Done / Live Pass.

### Code Facts
- Auth users durable via REQ-09
- Same project family lock (story AC-M02)
- Apply seam: `capybara/supabase/README.md` Present

### AC/DoD
- [x] AC-M02: Migrations target Supabase Postgres (same project family as Auth) — not Mongo
- [x] AC-M05: npm test / docs alone ≠ REQ-12 Done

### Где менять
- docs / apply seam note (product docs under `capybara/` — P3)

### Out of scope
- Invent new Supabase project · invent Live Pass · claim Phase 3 Done · PGDUR-05 live evidence body

### Проверка
Apply seam documented · Soft≠Live honesty stamp · acceptance-verification
