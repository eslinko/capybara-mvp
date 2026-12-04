# STORY-SCR-CAPY-HOST-02 — Packaging Dockerfile + railway.toml

## Meta
- **Key:** `STORY-SCR-CAPY-HOST-02-packaging`
- **Epic:** `EPIC-SCR-CAPY-HOST`
- **Status:** 🟢 Done (P3 2026-11-21T13:02:56Z · pkg-000065 · gate PASS · await OP P4/P8)
- **Parent REQ:** [`../../requirements/07-railway-family-host.md`](../../requirements/07-railway-family-host.md) §2 Packaging · AC-H02 · AC-H03 · AC-H04
- **Architecture:** [`../../architecture/07-railway-family-host/02-packaging-and-ownership.md`](../../architecture/07-railway-family-host/02-packaging-and-ownership.md)
- **Depends:** HOST-01
- **Blocks:** HOST-03
- **Execution skill:** `devops-engineer`
- **Materialized:** `2026-11-21T12:48:46Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-02-packaging/`](../../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-02-packaging/) · APPLY `2026-11-21T13:00:06Z`

## Scope
- Dockerfile: runtime image with host entry + runtime deps; CMD = production start (`npm start` / node entry).
- **Committed** thin `railway.toml` (operator default at materialize; arch DP6-C).
- Git ≠ image: do not treat `npm test` / hardhat as host Done (AC-H04).
- Secrets not baked into image (AC-H02); PORT from env at runtime.

## Out of scope
- Live remote health proof (HOST-03)
- DualAuth · invent multi-family fleet · Express CRUD product

## Verified current state
- Dockerfile / `.dockerignore` / `railway.toml`: **Present** (P3 2026-11-21T13:02:56Z)
- HOST-01 entry: Present · Live Railway = HOST-03 OOS

## Acceptance Criteria
- [x] Dockerfile Present; builds image that runs production start (AC-H03)
- [x] Image does not require Git-baked secrets for health (AC-H02)
- [x] Documented: unit/`npm test` green ≠ Phase 1 host Done (AC-H04)
- [x] Thin `railway.toml` committed (start/port wiring)

## Точки в коде
- Target: `capybara/Dockerfile` + `capybara/railway.toml` — name ≠ create until implement
- HOST-01 start script · `capybara/host/`

## Dependencies
HOST-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Dockerfile | Runtime deps + CMD production start. **Arch:** [`02-packaging-and-ownership.md`](../../../architecture/07-railway-family-host/02-packaging-and-ownership.md) |
| t02 | `railway.toml` | Thin start/port config committed |
| t03 | No secret bake | Health works with runtime env only (AC-H02) |
| t04 | AC-H04 honesty note | Document unit-green ≠ host Done |
| t05 | Build smoke | Image runs; hits `/health` locally or documented residual |

## Validation Gate
- [x] Dockerfile + railway.toml Present; start path matches HOST-01
- [x] `cd capybara && npm test` → **431 passing** (2026-11-21T13:02:56Z)
