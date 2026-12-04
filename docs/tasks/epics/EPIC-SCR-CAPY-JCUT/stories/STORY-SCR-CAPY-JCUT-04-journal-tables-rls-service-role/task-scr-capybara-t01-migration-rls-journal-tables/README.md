## Task workspace — `task-scr-capybara-t01-migration-rls-journal-tables`

- Story: [`../STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md`](../STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-11-28T10:06:52Z  
**Wave:** `pkg-000116-20261128-capy-jcut-04-journal-tables-rls-service-role`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-04 · `task-scr-capybara-t01-migration-rls-journal-tables`  
**Scaffolded:** 2026-11-28T10:04:58Z  
---

## Task: implement — Migration RLS journal tables Soft

### Цель
New migration RLS on 3 journal tables Soft (Q7).

### Code Facts
- Soft Present `supabase/migrations/20261128100628_jcut04_journal_tables_rls_service_role.sql` Soft≠Live
- ENABLE RLS on activity/advance/debt Soft
- Soft≠Live · ≠ invent Live Pass / Live RLS apply / REQ-14 Done

### AC/DoD
- [x] AC-J07 migration Present Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `capybara/supabase/migrations/` Soft

### Out of scope
- invent policy SQL as Done in story prose
- invent Live Pass / Live RLS apply

### Проверка
Migration Present Soft≠Live · jcut04 t01 · npm 664
