## Task workspace — `task-scr-capybara-t01-migrations-directory`

- Story: [`../STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md`](../STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md)
- Prerequisite: —

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done · P4 **Pass** (VAL 2026-11-27)  
**Closed:** 2026-11-27T17:55:15Z  
**Wave:** `pkg-000098-20261127-capy-pgdur-01-git-migrations-schema`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-01 · `task-scr-capybara-t01-migrations-directory`  
**Scaffolded:** 2026-11-27T17:52:09Z  
---

## Task: implement — Migrations directory

### Цель
Create git-owned `capybara/supabase/migrations/` Present. Filenames `YYYYMMDDHHMMSS_<slug>.sql` from `--print-utc-now` at **implement** (P3).

### Code Facts
- App SQL / `supabase/` — **Absent** (REQ §0) → **Present** post-P3
- Soft: arch-12 Present

### AC/DoD
- [x] AC-M01 soft: migrations dir path locked
- [x] AC-M02 soft: target Supabase Postgres path family

### Где менять
- `capybara/supabase/migrations/`

### Out of scope
- Empty stub SQL «so path exists» · invent path outside lock · product table bodies (t02/t03)

### Проверка
Dir Present · naming `YYYYMMDDHHMMSS_*.sql` · evidence: acceptance-verification
