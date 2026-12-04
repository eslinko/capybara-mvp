# STORY-SCR-CAPY-AUTH-02 — Supabase Auth user + bearer session

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-02-supabase-user-session`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-20T08:51:06Z)
- **Parent REQ:** [`../../../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../../../requirements/04-dual-auth-wallet-supabase-user.md) §2 Level 2 · AC-A02 · AC-A04
- **Architecture:** [`../../../../../architecture/04-dual-auth-wallet-supabase-user/02-logical-contracts-and-session.md`](../../../../../architecture/04-dual-auth-wallet-supabase-user/02-logical-contracts-and-session.md)
- **Depends:** AUTH-01 auth/ Present
- **Blocks:** AUTH-03, AUTH-04
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-02-supabase-user-session.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-02-supabase-user-session.md`
- **Package:** `pkg-000055-20261120-capy-auth-02-supabase-user-session`

CommonJS. Host-agnostic modules + unit tests. Bearer (not cookie). Supabase Auth (not custom users table). No invent HTTP / Railway YAML / DDL.

## Scope
- After valid AddressProof → create/link user via Supabase Auth.
- Issue bearer server session/token until logout or expiry (MVP).
- Bind proven address ↔ Supabase Auth user; prepare membership.userId for AUTH-03.
- Fail-closed when Supabase/session config classes missing.

## Out of scope
- DualAuthGate (AUTH-03); bootstrap (AUTH-04)
- Cookie session; invent DDL/RLS dump; address rebind; MetaMask UI; login private keys in app

## Verified current state (as-of-P3)
- AUTH-01 AddressProof: **Present** — consumed by bind
- Supabase Auth port + bearer: **Present** (memory double); live `@supabase/supabase-js` = **residual** label
- DualAuthGate: **Absent** (AUTH-03)

## Acceptance Criteria
- [x] Valid proof → Supabase Auth user create/link (AC-A02) — unit with Auth test double / fixture; live residual labeled if mock
- [x] Bearer session usable until logout/expiry (AC-A04)
- [x] Missing required env class → refuse bind/session (fail-closed)
- [x] No login private keys stored in app

## Точки в коде
- Target: `packages/core/src/auth/` (loadAuthEnvConfig, supabaseAuthPort, bindAddressToAuthUser, bearerSession)
- Tests: `tests/unit/auth-supabase-user-session.test.js`
- Consume: AUTH-01 AddressProof

## Dependencies
AUTH-01.

## Task queue (pkg-000055-20261120-capy-auth-02-supabase-user-session)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-env-config-failclosed](task-scr-capybara-t01-env-config-failclosed/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-supabase-auth-port](task-scr-capybara-t02-supabase-auth-port/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-auth-double-sinon](task-scr-capybara-t03-auth-double-sinon/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-bind-address-user](task-scr-capybara-t04-bind-address-user/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-bearer-session-issue](task-scr-capybara-t05-bearer-session-issue/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-validate-bearer-logout](task-scr-capybara-t06-validate-bearer-logout/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-unit-aca02-aca04-failclosed](task-scr-capybara-t07-unit-aca02-aca04-failclosed/README.md) | 🟢 Done |

## Validation Gate
- [x] Unit/integration with Supabase Auth test double or documented residual mock
- [x] `cd capybara && npm test` — **357 passing** (2026-11-20T08:51:06Z)

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-AUTH-02-supabase-user-session.md](story-acceptance-gate-STORY-SCR-CAPY-AUTH-02-supabase-user-session.md) PASS
