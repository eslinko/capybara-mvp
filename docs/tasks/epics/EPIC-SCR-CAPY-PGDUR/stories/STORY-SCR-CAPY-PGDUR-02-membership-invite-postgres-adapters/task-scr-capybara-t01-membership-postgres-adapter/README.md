## Task workspace — `task-scr-capybara-t01-membership-postgres-adapter`

- Story: [`../STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md`](../STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md)
- Prerequisite: PGDUR-01 Soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:22:09Z  
**Wave:** `pkg-000099-20261127-capy-pgdur-02-membership-invite-postgres-adapters`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-02 · `task-scr-capybara-t01-membership-postgres-adapter`  
**Scaffolded:** 2026-11-27T18:00:07Z  
---

## Task: implement — Membership Postgres adapter

### Цель
Postgres Membership adapter — **same method surface** as RAM `MembershipStore` → tables `families` / `memberships` via `@supabase/supabase-js` service.

### Code Facts
- `packages/core/src/membership/MembershipStore.js` Present (RAM)
- `packages/core/src/membership/PostgresMembershipStore.js` Present (P3)
- Soft: PGDUR-01 migrations Present

### AC/DoD
- [x] AC-P01: production host primary store for Family + Membership (+ pool/bootstrapped) = Postgres (`families` / `memberships`)
- [x] AC-P08 soft: surface injectable / unit doubles remain elsewhere

### Где менять
- `capybara/packages/core/src/membership/` (new adapter — P3)

### Out of scope
- Proof rows (PGDUR-03) · invent method surface beyond as-is · invent `pg` driver · host wiring (t03)

### Проверка
Surface parity · reads/writes via supabase-js service · Soft≠Live · acceptance-verification
