## Task workspace — `task-scr-capybara-t01-env-config-failclosed`

- Story: [`../STORY-SCR-CAPY-AUTH-02-supabase-user-session.md`](../STORY-SCR-CAPY-AUTH-02-supabase-user-session.md)
- Prerequisite: AUTH-01 auth/ Present · Supabase Auth / bearer Absent

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000055-20261120-capy-auth-02-supabase-user-session`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog AUTH-02 · `task-scr-capybara-t01-env-config-failclosed`  
**Scaffolded:** 2026-11-20T08:48:26Z  
---

## Task: implement — Env config loader (fail-closed)

### Цель
- Implemented: AUTH-02 P3 2026-11-20T08:51:06Z · npm test 357 passing · `packages/core/src/auth/` + `tests/unit/auth-supabase-user-session.test.js`

Required config classes: Supabase URL/key + bearer/JWT verify material. Exact env names Unknown (arch U1). Missing class → refuse.

### Code Facts
- AUTH-01 AddressProof Present under `packages/core/src/auth/`.
- `@supabase/supabase-js` Absent — port + test double; live residual.
- Target zone lock: `packages/core/src/auth/` · tests `tests/unit/auth-supabase-user-session.test.js`
- Exact env names Unknown (arch U1) — load by class.

### AC/DoD
- [x] Missing required class → refuse bind/session
- [x] Loader exposes typed fail-closed error

### Где менять
- `packages/core/src/auth/`

### Out of scope
- DualAuthGate (AUTH-03); bootstrap (AUTH-04); cookie transport; invent HTTP public API; invent Railway/Supabase DDL; MetaMask UI; address rebind; login private keys in app.

### Проверка
`cd capybara && npm test` — cover via `tests/unit/auth-supabase-user-session.test.js` (t07) and/or focused asserts for this task.
