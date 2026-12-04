## Task workspace — `task-scr-capybara-t01-presence-store-kind`

- Story: [`../STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`](../STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md)
- Prerequisite: soft PGDUR-02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T20:19:13Z  
**Wave:** `pkg-000104-20261127-capy-pgdur-06-durable-cast-invite-path-assert`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-06 · `task-scr-capybara-t01-presence-store-kind`  
**Scaffolded:** 2026-11-27T20:15:44Z  
---

## Task: implement — Presence / store kind

### Цель
Expose non-secret store kind (`postgres` | `fail-closed` | `memory-inject`) via `describeAuthEnvPresence` / startup log so operator sees SoT without guessing Table Editor vs RAM.

### Code Facts
- `describeAuthEnvPresence` Present — env flags only (`auth_env_ok` / supabase / bearer); **no** store kind
- `host/start.js` logs `describeAuthEnvPresence(env).line`
- `resolveMembershipInviteStores` Present — Postgres iff config + `createClient`; else FailClosed; inject → memory

### AC/DoD
- [x] AC-P06-04: startup/presence line reports store kind (no secrets)
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- `capybara/host/authHttp.js` (`describeAuthEnvPresence` + compose kind surface)
- `capybara/host/start.js` (if needed)

### Out of scope
- Invent Live Pass · secrets in log · treat pool/parent as durability switches

### Проверка
Presence line reports kind · Soft≠Live · AC-P06-04
