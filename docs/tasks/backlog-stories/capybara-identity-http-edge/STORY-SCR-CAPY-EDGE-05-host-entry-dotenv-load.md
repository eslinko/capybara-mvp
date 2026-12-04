# STORY-SCR-CAPY-EDGE-05 — Host entry loads package `.env` on `npm start`

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T13:02:43Z)
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) §2 Secrets / Process · AC-I05 (health no secret leak)
- **Architecture:** [`../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md`](../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) · [`00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md)
- **Analysis:** [`../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md`](../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md)
- **Depends:** EDGE-01
- **Blocks:** EDGE-06
- **Execution skill:** `javascript-pro`

## Scope
- On host entry (`require.main` → `npm start` → [`../../../../host/start.js`](../../../../host/start.js)), load package `.env` into `process.env` **before** `main()` / `resolveListenPort`.
- **Path model (improve vs cwd-only uploader):** reuse CLI [`CAPYBARA_DOTENV_PATH`](../../../../packages/core/src/env-path.js) + `dotenv` (same as [`packages/core/src/config/index.js`](../../../../packages/core/src/config/index.js)).
- Do **not** overwrite keys already set in `process.env` (Railway / platform win).
- Missing `.env` file → silent continue (image has no `.env`).
- Never log file contents / secrets (AC-H02 / AC-I05).
- Unit/wire: entry calls loader; missing-key fill; no-overwrite; no secret dump in start path.

## Out of scope
- Operator manual / `.env.example` body (EDGE-06)
- Railway live Done claim · REQ-09 / REQ-10
- Inventing new env names beyond arch keyMap
- Rewriting CLI `config/index.js` · copying uploader `loadEnvFromFile` parser · startup diagnostics dump (uploader-style) this wave

## Verified current state
- [`host/start.js`](../../../../host/start.js): `main(process.env)` only — **no** dotenv / file loader
- CLI dotenv Present via `CAPYBARA_DOTENV_PATH`
- Auth keyMap / fail-closed Present (EDGE-01); symptom without shell export: `EAUTH_ENV_MISSING` / `supabaseUrl`
- Manual §2.1 documents gap + shell workaround (EDGE-04 Present; update = EDGE-06)

## Acceptance Criteria
- [x] `cd capybara && npm start` with filled package `.env` (`PORT` + auth classes) does **not** fail identity ops solely because `.env` was never loaded into the process
- [x] Loader uses `CAPYBARA_DOTENV_PATH` (not invent a second path SSOT)
- [x] Existing `process.env` keys are not overwritten by file values
- [x] Absent `.env` does not crash entry (silent skip)
- [x] No secret / env dump in start logs (AC-H02 / AC-I05)
- [x] Unit/wire green; do **not** claim Phase 2 Done from this story alone (AC-I06)

## Точки в коде
- [`../../../../host/start.js`](../../../../host/start.js)
- [`../../../../packages/core/src/env-path.js`](../../../../packages/core/src/env-path.js)
- `dotenv` (workspace via `packages/core`)
- Tests: extend [`../../../../tests/unit/host-entry-health.test.js`](../../../../tests/unit/host-entry-health.test.js) and/or dedicated host-dotenv unit

## Dependencies
EDGE-01 (auth keyMap / fail-closed Present). Soft: HOST-01 entry Present.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Entry loader | `loadHostDotenv` (or equiv) on `require.main` before `main()` |
| t02 | Path SSOT | `CAPYBARA_DOTENV_PATH` + dotenv; no overwrite |
| t03 | Unit/wire | Call site + no-overwrite + no secret log in start.js |
| t04 | Honesty | Do not claim Phase 2 / live Done |

## Validation Gate
- [x] AC above + `cd capybara && npm test` → **460 passing** (2026-11-22T13:02:43Z); loader Present — local challenge without `set -a`/`source` when `.env` Present with required keys
