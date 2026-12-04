# STORY-SCR-CAPY-SBPORT-03 — Package @supabase/supabase-js for host image

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (pkg-000081 · P3 2026-11-24T14:42:02Z · gate PASS · npm 504)
- **Parent REQ:** [`../../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md) §5 · packaging
- **Architecture:** [`../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md`](../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md)
- **Proposal matrix:** C6 · AC-S01 (runtime) · AC-S04 class — [`../../analysis/proposal-sbport-stories-2026-11-24.md`](../../analysis/proposal-sbport-stories-2026-11-24.md)
- **Depends:** soft SBPORT-01
- **Blocks:** SBPORT-04 (soft)
- **Execution skill:** `devops-engineer` (fallback `javascript-pro`)
- **Materialized:** `2026-11-24T13:41:00Z`

## Scope
- Add `@supabase/supabase-js` to `@capybara/core` lockfile.
- Ensure Dockerfile / workspace install puts dep in Railway image (Git ownership ≠ image packaging).
- Do not bake secrets into image.

## Out of scope
- Port algorithm (SBPORT-01) · host selection (SBPORT-02) · live MetaMask proof

## Verified current state
- `@supabase/supabase-js` Present in `@capybara/core` + lockfile; Dockerfile workspace install path Present; secrets env-only

## Acceptance Criteria
- [x] Production image can `require` live port dependency (supports AC-S01)
- [x] Secrets not committed / not baked (AC-S04 class)

## Точки в коде
- `packages/core/package.json` · root lockfile · `Dockerfile`

## Dependencies
Soft parallel with SBPORT-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Add dep to @capybara/core | lockfile update |
| t02 | Image install verify | Dockerfile workspace install pulls supabase-js |
| t03 | No secret bake | env-only credentials |

## Validation Gate
- [ ] Dep Present in install path; no REQ-09 Done claim from packaging alone
