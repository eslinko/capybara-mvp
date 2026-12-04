## Task workspace — `task-scr-capybara-t02-invite-postgres-adapter`

- Story: [`../STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md`](../STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md)
- Prerequisite: PGDUR-01 Soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:22:09Z  
**Wave:** `pkg-000099-20261127-capy-pgdur-02-membership-invite-postgres-adapters`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-02 · `task-scr-capybara-t02-invite-postgres-adapter`  
**Scaffolded:** 2026-11-27T18:00:07Z  
---

## Task: implement — Invite Postgres adapter

### Цель
Postgres Invite adapter — **same method surface** as RAM `InviteStore` → table `invites` via `@supabase/supabase-js` service.

### Code Facts
- `packages/core/src/invite/InviteStore.js` Present (RAM)
- `packages/core/src/invite/PostgresInviteStore.js` Present (P3)
- Soft: PGDUR-01 migrations Present

### AC/DoD
- [x] AC-P02: invites in `invites` survive process restart / durable store contract
- [x] AC-P08 soft: surface injectable / unit doubles remain elsewhere

### Где менять
- `capybara/packages/core/src/invite/` (new adapter — P3)

### Out of scope
- Opaque invite token · challenge/Bearer durability · host wiring (t03)

### Проверка
Surface parity · durable invite contract · Soft≠Live · acceptance-verification
