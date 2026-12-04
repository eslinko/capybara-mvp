## Task workspace — `task-scr-capybara-t02-identity-tables`

- Story: [`../STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md`](../STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md)
- Prerequisite: t01 Soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done · P4 **Pass** (VAL 2026-11-27)  
**Closed:** 2026-11-27T17:55:15Z  
**Wave:** `pkg-000098-20261127-capy-pgdur-01-git-migrations-schema`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-01 · `task-scr-capybara-t02-identity-tables`  
**Scaffolded:** 2026-11-27T17:52:09Z  
---

## Task: implement — Identity tables

### Цель
SQL migrations for locked tables `families` · `memberships` · `invites`. Columns from as-is MembershipStore / InviteStore — no silent invent.

### Code Facts
- `packages/core/src/membership/MembershipStore.js` Present
- `packages/core/src/invite/InviteStore.js` Present
- Migration: `supabase/migrations/20261127175330_pgdur01_identity_tables.sql` Present

### AC/DoD
- [x] AC-M01: identity tables among seven locked names
- [x] AC-M03: no pending-challenge / bearer / sign_token tables
- [x] AC-M04: column set traceable — no silent invent fields

### Где менять
- `capybara/supabase/migrations/*.sql` (P3)

### Out of scope
- Auth users DDL · adapters (PGDUR-02) · empty stub SQL

### Проверка
Three tables Present · columns cite as-is · acceptance-verification
