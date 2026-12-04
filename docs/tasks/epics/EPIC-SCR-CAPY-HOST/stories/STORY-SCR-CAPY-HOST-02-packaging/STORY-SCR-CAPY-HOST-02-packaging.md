# STORY-SCR-CAPY-HOST-02 — Packaging Dockerfile + railway.toml

## Meta
- **Key:** `STORY-SCR-CAPY-HOST-02-packaging`
- **Epic:** `EPIC-SCR-CAPY-HOST`
- **Status:** 🟢 Done (P3 2026-11-21T13:02:56Z)
- **Parent REQ:** [`../../../../../requirements/07-railway-family-host.md`](../../../../../requirements/07-railway-family-host.md) §2 Packaging · AC-H02 · AC-H03 · AC-H04
- **Architecture:** [`../../../../../architecture/07-railway-family-host/02-packaging-and-ownership.md`](../../../../../architecture/07-railway-family-host/02-packaging-and-ownership.md)
- **Depends:** HOST-01 Done
- **Blocks:** HOST-03
- **Execution skill:** `devops-engineer`
- **source:** `backlog-stories/capybara-railway-host/STORY-SCR-CAPY-HOST-02-packaging.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-railway-host/STORY-SCR-CAPY-HOST-02-packaging.md`
- **Package:** `pkg-000065-20261121-capy-host-02-packaging`
- **Scaffolded:** `2026-11-21T13:00:06Z`
- **P3 Done:** `2026-11-21T13:02:56Z`

Dockerfile + thin railway.toml. UX skip / hasUxPipeline=false. Live remote health = HOST-03 OOS.

## Scope
- Dockerfile: runtime image with host entry + runtime deps; CMD = production start (`npm start` / node entry).
- **Committed** thin `railway.toml`.
- Git ≠ image: do not treat `npm test` / hardhat as host Done (AC-H04).
- Secrets not baked into image (AC-H02); PORT from env at runtime.

## Out of scope
- Live remote health proof (HOST-03)
- DualAuth · invent multi-family fleet · Express CRUD product

## Verified current state (as-of-P3)
- HOST-01 entry: **Present** (`capybara/host/` + `npm start`)
- Dockerfile / `.dockerignore` / `railway.toml`: **Present**
- Image smoke: local docker `GET /health` 200 (live Railway = HOST-03)

## Acceptance Criteria
- [x] Dockerfile Present; builds image that runs production start (AC-H03)
- [x] Image does not require Git-baked secrets for health (AC-H02)
- [x] Documented: unit/`npm test` green ≠ Phase 1 host Done (AC-H04)
- [x] Thin `railway.toml` committed (start/port wiring)

## Точки в коде
- `capybara/Dockerfile` · `capybara/.dockerignore` · `capybara/railway.toml`
- HOST-01: `capybara/host/` · `package.json` `start`
- Honesty: `docs/architecture/07-railway-family-host/02-packaging-and-ownership.md` §AC-H04

## Dependencies
HOST-01 Done.

## Technical subtasks

| ID | Folder | Кратко | Status |
|----|--------|--------|--------|
| t01 | task-scr-capybara-t01-dockerfile | Dockerfile | 🟢 Done |
| t02 | task-scr-capybara-t02-railway-toml | railway.toml | 🟢 Done |
| t03 | task-scr-capybara-t03-no-secret-bake | No secret bake | 🟢 Done |
| t04 | task-scr-capybara-t04-ac-h04-honesty-note | AC-H04 honesty note | 🟢 Done |
| t05 | task-scr-capybara-t05-build-smoke | Build smoke | 🟢 Done |

## Validation Gate
- [x] Dockerfile + railway.toml Present; start path matches HOST-01
- [x] `cd capybara && npm test` → **431 passing** (2026-11-21T13:02:56Z)
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-HOST-02-packaging.md`](./story-acceptance-gate-STORY-SCR-CAPY-HOST-02-packaging.md) **PASS**
