# STORY-SCR-CAPY-AUTH-02 — Supabase Auth user + bearer session

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-02-supabase-user-session`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-20T08:51:06Z · pkg-000055 · source retained)
- **Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) §2 Level 2 · AC-A02 · AC-A04
- **Architecture:** [`../../architecture/04-dual-auth-wallet-supabase-user/02-logical-contracts-and-session.md`](../../architecture/04-dual-auth-wallet-supabase-user/02-logical-contracts-and-session.md)
- **Depends:** AUTH-01
- **Blocks:** AUTH-03, AUTH-04
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T08:29:19Z`

## Scope
- Host-agnostic **modules + unit tests** (live Railway + real Supabase project = residual / Phase 1–2 proof).
- After valid AddressProof → create/link user via **Supabase Auth** (not a custom users table instead of Auth).
- Issue **bearer** server session/token until logout or expiry (MVP) — client sends `Authorization` bearer; not httpOnly-cookie path in this epic.
- Bind proven address ↔ Supabase Auth user; prepare `membership.userId` for AUTH-03.
- Fail-closed when Supabase/session config classes missing.

## Out of scope
- DualAuthGate wiring (AUTH-03); bootstrap (AUTH-04)
- Invent full Supabase DDL / RLS policy dump beyond Auth bind needs
- Cookie session transport
- Address rebind (AC-A07)
- Private keys in app for login

## Verified current state
- Supabase Auth client / session: **Absent**
- `MembershipStore` JSDoc: persistence Unknown → REQ-04 ([`MembershipStore.js:6-8`](../../../../packages/core/src/membership/MembershipStore.js))

## Acceptance Criteria
- [x] Valid proof → Supabase Auth user create/link (AC-A02) — unit with Auth test double / fixture; live residual labeled if mock
- [x] Bearer session usable until logout/expiry (AC-A04)
- [x] Missing required env class → refuse bind/session (fail-closed)
- [x] No login private keys stored in app

## Точки в коде
- Target (logical): `packages/core/src/auth/` — Supabase Auth port + bearer session (filenames TBD P1.3)
- Consume: AUTH-01 AddressProof
- As-is: `@supabase/supabase-js` **Absent** in root package.json — inject port + test double; live client = residual

## Dependencies
AUTH-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Env config loader (fail-closed) | Required **classes**: Supabase URL/key, bearer/JWT verify material; exact env **names** Unknown (arch U1). Missing class → refuse. **Arch:** [`04-runtime-packaging-verify-env.md`](../../../architecture/04-dual-auth-wallet-supabase-user/04-runtime-packaging-verify-env.md) |
| t02 | `SupabaseAuthPort` interface | create/link user after AddressProof via **Supabase Auth** (not custom users-table-as-Auth). Operator lock |
| t03 | In-memory / sinon Auth double | Unit without live project; live Supabase = residual label. **Arch:** deploy residual |
| t04 | Bind address ↔ Supabase Auth user id | Return `SupabaseUserLink`; value ready for `membership.userId` (write may complete in AUTH-03). **Arch:** [`02-logical-contracts-and-session.md`](../../../architecture/04-dual-auth-wallet-supabase-user/02-logical-contracts-and-session.md) |
| t05 | Bearer session issue | After bind: bearer token until logout/expiry; **not** cookie. AC-A04. Operator lock transport=bearer |
| t06 | `validateBearer` / logout | Invalid/expired/missing → fail; logout invalidates session. **Arch:** Session |
| t07 | Unit AC-A02/A04 + fail-closed env | mocha + Auth double; no login private keys stored |

## Validation Gate
- [x] Unit/integration with Supabase Auth test double or documented residual mock
- [x] `cd capybara && npm test` — 357 passing (2026-11-20T08:51:06Z)
