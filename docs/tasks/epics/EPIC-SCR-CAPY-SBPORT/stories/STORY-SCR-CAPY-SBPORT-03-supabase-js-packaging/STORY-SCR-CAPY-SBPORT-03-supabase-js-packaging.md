# STORY-SCR-CAPY-SBPORT-03 — Package @supabase/supabase-js for host image

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (pkg-000081-20261124-capy-sbport-03-supabase-js-packaging · P3 2026-11-24T14:42:02Z)
- **Parent REQ:** [`../../../../../requirements/09-live-supabase-auth-port.md`](../../../../../requirements/09-live-supabase-auth-port.md) §5 · packaging
- **Architecture:** [`../../../../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md`](../../../../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md)
- **Depends:** soft SBPORT-01
- **Blocks:** SBPORT-04 (soft)
- **Execution skill:** `devops-engineer` (fallback `javascript-pro`)
- **source:** `backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md`
- **Package:** `pkg-000081-20261124-capy-sbport-03-supabase-js-packaging`
- **Scaffolded:** `2026-11-24T14:38:48Z`
- **P1.3 picks:** `packages/core/package.json` · `package-lock.json` · `Dockerfile`

## Scope
- Add `@supabase/supabase-js` to `@capybara/core` lockfile.
- Ensure Dockerfile / workspace install puts dep in Railway image (Git ownership ≠ image packaging).
- Do not bake secrets into image.

## Out of scope
- Port algorithm (SBPORT-01) · host selection (SBPORT-02) · live MetaMask proof

## Verified current state (post-P3)
- `@supabase/supabase-js` Present in core deps + lockfile · `require` createClient Present
- Dockerfile workspace install comments + path Present · .dockerignore .env Present
- Tests: `tests/unit/host-supabase-js-packaging.test.js` · npm 504

## Acceptance Criteria
- [x] Production image can `require` live port dependency (supports AC-S01)
- [x] Secrets not committed / not baked (AC-S04 class)

## Точки в коде
- `packages/core/package.json` · root lockfile · `Dockerfile` · `.dockerignore`
- Tests: `tests/unit/host-supabase-js-packaging.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-add-dep-to-capybara-core | 🟢 Done |
| t02 | task-scr-capybara-t02-image-install-verify | 🟢 Done |
| t03 | task-scr-capybara-t03-no-secret-bake | 🟢 Done |

## Validation Gate
- [x] Dep Present in install path; no REQ-09 Done claim from packaging alone
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md`](./story-acceptance-gate-STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md) **PASS** · Date 2026-11-24T14:42:02Z
