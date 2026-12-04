# STORY-SCR-CAPY-SBPORT-02 — Host live port wiring (no silent memory)

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (pkg-000080-20261124-capy-sbport-02-host-live-port-wiring · P3 2026-11-24T14:34:56Z)
- **Parent REQ:** [`../../../../../requirements/09-live-supabase-auth-port.md`](../../../../../requirements/09-live-supabase-auth-port.md) §2 · AC-S01 · AC-S03 · AC-S04
- **Architecture:** [`../../../../../architecture/09-live-supabase-auth-port/02-host-wiring-env-fail-closed.md`](../../../../../architecture/09-live-supabase-auth-port/02-host-wiring-env-fail-closed.md)
- **Depends:** SBPORT-01
- **Blocks:** SBPORT-04
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md`
- **Package:** `pkg-000080-20261124-capy-sbport-02-host-live-port-wiring`
- **Scaffolded:** `2026-11-24T14:29:45Z`
- **P1.3 picks:** `host/authHttp.js` · `createAuthRuntime` · `PRODUCTION_AUTH_KEY_MAP` · `withSupabaseKeyAlias`

## Scope
- `createAuthRuntime`: auth env config Present → live port; missing → fail-closed on identity.
- Forbid silent memory when config Present (unless explicit test inject).
- KeyMap: `SUPABASE_URL` · `SUPABASE_SECRET_KEY` (+ `SUPABASE_SERVICE_ROLE_KEY` alias) · `CAPY_BEARER_SECRET`.
- No secrets in `/health` or auth error bodies.

## Out of scope
- Inventing new env names · wallet/mint secrets · membership persistence · port algorithm (01)

## Verified current state (post-P3)
- `resolveAuthPort` Present · silent memory default removed
- Units: `tests/unit/host-auth-live-port-wiring.test.js` · npm 499

## Acceptance Criteria
- [x] Production path uses live port when config Present (AC-S01)
- [x] Missing/invalid env fail-closed; no silent memory fallback (AC-S03)
- [x] Secrets not leaked via health/auth responses (AC-S04)

## Точки в коде
- `host/authHttp.js`
- Tests: `tests/unit/host-auth-live-port-wiring.test.js` (+ inject updates in host-auth/sign tests)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-selection-rule-create-auth-runtime | 🟢 Done |
| t02 | task-scr-capybara-t02-fail-closed-paths | 🟢 Done |
| t03 | task-scr-capybara-t03-secret-hygiene-checks | 🟢 Done |

## Validation Gate
- [x] AC-S01/S03/S04 unit; no Phase 2 Done claim alone
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md`](./story-acceptance-gate-STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md) **PASS** · Date 2026-11-24T14:34:56Z
