# STORY-SCR-CAPY-HOST-01 — Thin host entry + health

## Meta
- **Key:** `STORY-SCR-CAPY-HOST-01-host-entry-health`
- **Epic:** `EPIC-SCR-CAPY-HOST`
- **Status:** 🟢 Done (P3 2026-11-21T12:57:31Z · P8 2026-11-21T12:59:12Z)
- **Parent REQ:** [`../../requirements/07-railway-family-host.md`](../../requirements/07-railway-family-host.md) §2 Surface · §5 · AC-H02 · AC-H03 · AC-H05
- **Architecture:** [`../../architecture/07-railway-family-host/01-host-entry-and-health.md`](../../architecture/07-railway-family-host/01-host-entry-and-health.md) · [`00-overview.md`](../../architecture/07-railway-family-host/00-overview.md)
- **Depends:** —
- **Blocks:** HOST-02, HOST-03
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-21T12:48:46Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-01-host-entry-health/`](../../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-01-host-entry-health/) · APPLY `2026-11-21T12:54:29Z`

## Scope
- Modules + tests: thin host shell via Node `http` (no Express CRUD product API).
- Entry under logical **`capybara/host/`** (operator default at materialize).
- Listen on `process.env.PORT` (fail-closed if missing when started for host mode).
- `GET /health` → 200 + minimal `{ ok: true }`; body must not include secrets/env.
- Wire production start: `npm run start` → host entry (not `cli` / `test`).
- Phase 2 auth mount-point = boundary comment only; no DualAuth implement.

## Out of scope
- Dockerfile / railway.toml (HOST-02)
- Live Railway deploy (HOST-03)
- DualAuth / wallet UI · MCP/Skill · Express family CRUD

## Verified current state
- HTTP listen / `/health`: **Absent** (REQ §0; no createServer in capybara JS)
- [`package.json`](../../../../package.json) scripts: `test` / `cli` / `compile` only — no `start`
- Dockerfile / railway.toml: **Absent**

## Acceptance Criteria
- [x] Local/prod-entry: process listens on PORT; missing PORT → fail-closed (documented)
- [x] `GET /health` → 200; body minimal ok; no secrets leaked (AC-H02)
- [x] `npm run start` runs host entry, not CLI (AC-H03)
- [x] Unit or thin harness for health handler without requiring Railway
- [x] No money/pool keys required in browser/ChatGPT for this story (AC-H05)

## Точки в коде
- [`package.json`](../../../../package.json) (add `start` — implement wave)
- Target (logical): `capybara/host/` entry (name ≠ create until P1.3/implement)

## Dependencies
—

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Host entry module | `node:http` server; listen `PORT`. **Arch:** [`01-host-entry-and-health.md`](../../../architecture/07-railway-family-host/01-host-entry-and-health.md) |
| t02 | `GET /health` | 200 + `{ ok: true }`; no env leak (AC-H02) |
| t03 | Fail-closed missing PORT | Exit/error when PORT absent in host start |
| t04 | `npm run start` | Wire to host entry; not cli/test (AC-H03). **As-is:** [`package.json`](../../../../package.json) |
| t05 | Phase 2 boundary note | Comment/JSDoc: auth edge later on same process |
| t06 | Unit/thin harness | Health without Railway |

## Validation Gate
- [x] Health harness + `npm start` local
- [x] `cd capybara && npm test` → **431 passing**
