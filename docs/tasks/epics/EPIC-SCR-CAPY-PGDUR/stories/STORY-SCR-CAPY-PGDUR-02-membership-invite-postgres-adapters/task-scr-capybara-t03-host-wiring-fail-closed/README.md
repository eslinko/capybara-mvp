## Task workspace — `task-scr-capybara-t03-host-wiring-fail-closed`

- Story: [`../STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md`](../STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md)
- Prerequisite: t01 Soft · t02 Soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:22:09Z  
**Wave:** `pkg-000099-20261127-capy-pgdur-02-membership-invite-postgres-adapters`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-02 · `task-scr-capybara-t03-host-wiring-fail-closed`  
**Scaffolded:** 2026-11-27T18:00:07Z  
---

## Task: implement — Host wiring fail-closed

### Цель
Wire `createAuthRuntime`: production durable mode → Postgres adapters; **fail-closed** if env missing/invalid — **no silent RAM-only SoT**. Reuse `SUPABASE_URL` / `SUPABASE_SECRET_KEY` (+ alias). Secrets not leaked via health/auth error bodies (AC-P07 class).

### Code Facts
- `host/authHttp.js` `resolveMembershipInviteStores` Present
- `host/server.js` passes `createClient` for production compose
- FailClosed stores Present when config/client missing

### AC/DoD
- [x] AC-P06: missing/invalid config → fail-closed durable paths; no silent empty RAM success
- [x] AC-P07 class: secrets not leaked via health/auth error bodies on durable wiring
- [x] AC-P01 / AC-P02 wire: durable primary when config Present + createClient

### Где менять
- `capybara/host/authHttp.js` · `capybara/host/server.js`

### Out of scope
- Invent `DATABASE_URL` · invent Live Pass · journals/proof · claim REQ-12 Done

### Проверка
Durable when config+createClient · fail-closed when missing · Soft≠Live · acceptance-verification
