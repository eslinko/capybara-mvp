# STORY-SCR-CAPY-EDGE-05 — Host entry loads package `.env` on `npm start`

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T13:02:43Z)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) §2 Secrets / Process · AC-I05 (health no secret leak)
- **Architecture:** [`../../../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md`](../../../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) · [`00-overview.md`](../../../../../architecture/08-identity-http-edge-on-host/00-overview.md)
- **Analysis:** [`../../../../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md`](../../../../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md)
- **Depends:** EDGE-01
- **Blocks:** EDGE-06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md`
- **Package:** `pkg-000071-20261122-capy-edge-05-host-entry-dotenv-load`
- **Scaffolded:** `2026-11-22T12:59:24Z`
- **P3 Done:** `2026-11-22T13:02:43Z`
- **P1.3 picks:** path SSOT `CAPYBARA_DOTENV_PATH` · load before `main()` · no overwrite · silent missing file

## Scope
- On host entry (`require.main` → `npm start` → `host/start.js`), load package `.env` into `process.env` **before** `main()` / `resolveListenPort`.
- Path model: reuse CLI `CAPYBARA_DOTENV_PATH` + `dotenv` (same as `packages/core/src/config/index.js`).
- Do **not** overwrite keys already set in `process.env` (Railway / platform win).
- Missing `.env` file → silent continue.
- Never log file contents / secrets (AC-H02 / AC-I05).
- Unit/wire: entry calls loader; missing-key fill; no-overwrite; no secret dump in start path.

## Out of scope
- Operator manual / `.env.example` body (EDGE-06)
- Railway live Done claim · REQ-09 / REQ-10
- Inventing new env names beyond arch keyMap
- Rewriting CLI `config/index.js` · copying uploader `loadEnvFromFile` parser · startup diagnostics dump

## Verified current state (as-of-P3)
- `host/loadHostDotenv.js` **Present** · `CAPYBARA_DOTENV_PATH` + dotenv `override: false`
- `host/start.js` `require.main` → `loadHostDotenv` before `main()`
- Unit: `tests/unit/host-entry-dotenv.test.js` · `npm test` **460 passing**
- Phase 2 Done **not** claimed (AC-I06)

## Acceptance Criteria
- [x] `cd capybara && npm start` with filled package `.env` (`PORT` + auth classes) does **not** fail identity ops solely because `.env` was never loaded into the process
- [x] Loader uses `CAPYBARA_DOTENV_PATH` (not invent a second path SSOT)
- [x] Existing `process.env` keys are not overwritten by file values
- [x] Absent `.env` does not crash entry (silent skip)
- [x] No secret / env dump in start logs (AC-H02 / AC-I05)
- [x] Unit/wire green; do **not** claim Phase 2 Done from this story alone (AC-I06)

## Точки в коде
- `host/start.js` · `host/loadHostDotenv.js`
- `packages/core/src/env-path.js`
- `dotenv` (workspace via `packages/core`)
- `tests/unit/host-entry-dotenv.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-entry-loader | 🟢 Done |
| t02 | task-scr-capybara-t02-path-ssot | 🟢 Done |
| t03 | task-scr-capybara-t03-unit-wire | 🟢 Done |
| t04 | task-scr-capybara-t04-honesty | 🟢 Done |

## Validation Gate
- [x] AC above + `cd capybara && npm test` → **460 passing** (2026-11-22T13:02:43Z)
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md) **PASS**
