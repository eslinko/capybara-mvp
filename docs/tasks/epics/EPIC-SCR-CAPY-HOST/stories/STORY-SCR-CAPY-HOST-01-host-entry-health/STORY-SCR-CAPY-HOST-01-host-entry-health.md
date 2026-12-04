# STORY-SCR-CAPY-HOST-01 — Thin host entry + health

## Meta
- **Key:** `STORY-SCR-CAPY-HOST-01-host-entry-health`
- **Epic:** `EPIC-SCR-CAPY-HOST`
- **Status:** 🟢 Done (P3 2026-11-21T12:57:31Z · P8 2026-11-21T12:59:12Z)
- **Parent REQ:** [`../../../../../requirements/07-railway-family-host.md`](../../../../../requirements/07-railway-family-host.md) §2 Surface · §5 · AC-H02 · AC-H03 · AC-H05
- **Architecture:** [`../../../../../architecture/07-railway-family-host/01-host-entry-and-health.md`](../../../../../architecture/07-railway-family-host/01-host-entry-and-health.md) · [`00-overview.md`](../../../../../architecture/07-railway-family-host/00-overview.md)
- **Depends:** —
- **Blocks:** HOST-02, HOST-03
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-railway-host/STORY-SCR-CAPY-HOST-01-host-entry-health.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-railway-host/STORY-SCR-CAPY-HOST-01-host-entry-health.md`
- **Package:** `pkg-000064-20261121-capy-host-01-host-entry-health`
- **Scaffolded:** `2026-11-21T12:54:29Z`

CommonJS. Thin host shell via Node `http`. Path `capybara/host/`. UX skip. Live Railway = HOST-03 OOS.

## Scope
- Modules + tests: thin host shell via Node `http` (no Express CRUD product API).
- Entry under logical **`capybara/host/`**.
- Listen on `process.env.PORT` (fail-closed if missing when started for host mode).
- `GET /health` → 200 + minimal `{ ok: true }`; body must not include secrets/env.
- Wire production start: `npm run start` → host entry (not `cli` / `test`).
- Phase 2 auth mount-point = boundary comment only; no DualAuth implement.

## Out of scope
- Dockerfile / railway.toml (HOST-02)
- Live Railway deploy (HOST-03)
- DualAuth / wallet UI · MCP/Skill · Express family CRUD

## Verified current state (as-of-scaffold)
- HTTP listen / `/health`: **Present** (`host/`)
- `package.json` `start`: **Present** → `node host/start.js`
- Dockerfile / railway.toml: **Absent** (HOST-02)
- `capybara/host/`: **Present**

## Acceptance Criteria
- [x] Local/prod-entry: process listens on PORT; missing PORT → fail-closed (documented)
- [x] `GET /health` → 200; body minimal ok; no secrets leaked (AC-H02)
- [x] `npm run start` runs host entry, not CLI (AC-H03)
- [x] Unit or thin harness for health handler without requiring Railway
- [x] No money/pool keys required in browser/ChatGPT for this story (AC-H05)

## Точки в коде
- `package.json` (add `start`)
- Target: `capybara/host/` entry

## Dependencies
—

## Technical subtasks

| ID | Folder | Кратко |
|----|--------|--------|
| t01 | task-scr-capybara-t01-host-entry-module | Host entry module |
| t02 | task-scr-capybara-t02-get-health | GET /health |
| t03 | task-scr-capybara-t03-fail-closed-missing-port | Fail-closed missing PORT |
| t04 | task-scr-capybara-t04-npm-run-start | npm run start |
| t05 | task-scr-capybara-t05-phase2-boundary-note | Phase 2 boundary note |
| t06 | task-scr-capybara-t06-unit-thin-harness | Unit/thin harness |

## Validation Gate
- [x] Health harness + `npm start` local
- [x] `cd capybara && npm test` → **431 passing**
