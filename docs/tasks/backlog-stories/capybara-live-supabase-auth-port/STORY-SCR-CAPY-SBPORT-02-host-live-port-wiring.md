# STORY-SCR-CAPY-SBPORT-02 — Host live port wiring (no silent memory)

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (pkg-000080 · P3 2026-11-24T14:34:56Z · gate PASS · npm 499)
- **Parent REQ:** [`../../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md) §2 · AC-S01 · AC-S03 · AC-S04
- **Architecture:** [`../../architecture/09-live-supabase-auth-port/02-host-wiring-env-fail-closed.md`](../../architecture/09-live-supabase-auth-port/02-host-wiring-env-fail-closed.md)
- **Proposal matrix:** C3 · C4 · C5 · AC-S01 · S03 · S04 — [`../../analysis/proposal-sbport-stories-2026-11-24.md`](../../analysis/proposal-sbport-stories-2026-11-24.md)
- **Depends:** SBPORT-01
- **Blocks:** SBPORT-04
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-24T13:41:00Z`

## Scope
- `createAuthRuntime`: auth env config Present → live port; missing → fail-closed on identity.
- Forbid silent memory when config Present (unless explicit test inject).
- KeyMap: `SUPABASE_URL` · `SUPABASE_SECRET_KEY` (+ `SUPABASE_SERVICE_ROLE_KEY` alias) · `CAPY_BEARER_SECRET`.
- No secrets in `/health` or auth error bodies.

## Out of scope
- Inventing new env names · wallet/mint secrets · membership persistence · port algorithm (01)

## Verified current state
- `resolveAuthPort` in [`../../../../host/authHttp.js`](../../../../host/authHttp.js): config Present → live; missing → fail-closed; inject for units; no silent memory default

## Acceptance Criteria
- [x] Production path uses live port when config Present (AC-S01)
- [x] Missing/invalid env fail-closed; no silent memory fallback (AC-S03)
- [x] Secrets not leaked via health/auth responses (AC-S04)

## Точки в коде
- `host/authHttp.js` — `createAuthRuntime` · `PRODUCTION_AUTH_KEY_MAP` · `withSupabaseKeyAlias`

## Dependencies
SBPORT-01. Soft: SBPORT-03 for image runtime.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Selection rule in createAuthRuntime | config ok → live; inject overrides for tests |
| t02 | Fail-closed paths | missing config → requireRuntimeConfig behavior |
| t03 | Secret hygiene checks | health/auth bodies never echo keys |

## Validation Gate
- [ ] AC-S01/S03/S04 unit; no Phase 2 Done claim alone
