# STORY-SCR-CAPY-HOST-03 — Railway topology + live health

## Meta
- **Key:** `STORY-SCR-CAPY-HOST-03-railway-live-health`
- **Epic:** `EPIC-SCR-CAPY-HOST`
- **Status:** 🟢 Done (P3 2026-11-21T13:13:38Z)
- **Parent REQ:** [`../../../../../requirements/07-railway-family-host.md`](../../../../../requirements/07-railway-family-host.md) AC-H01 · AC-H04 · AC-H06 · §2 Topology
- **Architecture:** [`../../../../../architecture/07-railway-family-host/03-env-verify-deploy-residual.md`](../../../../../architecture/07-railway-family-host/03-env-verify-deploy-residual.md) · [`00-overview.md`](../../../../../architecture/07-railway-family-host/00-overview.md)
- **Depends:** HOST-01 Done · HOST-02 Done
- **Execution skill:** `devops-engineer`
- **source:** `backlog-stories/capybara-railway-host/STORY-SCR-CAPY-HOST-03-railway-live-health.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-railway-host/STORY-SCR-CAPY-HOST-03-railway-live-health.md`
- **Package:** `pkg-000066-20261121-capy-host-03-railway-live-health`
- **Scaffolded:** `2026-11-21T13:06:55Z`
- **P3 Done:** `2026-11-21T13:13:38Z`

Topology + live remote health. UX skip / hasUxPipeline=false.

## Scope
- Document/operate MVP topology: one Railway project **Capybara** + one host service (AC-H06).
- Deploy (Railway MCP or CLI) using HOST-02 packaging; prove **remote** `GET /health` OK (AC-H01).
- Local `npm start` + curl = residual / prep — not Phase 1 Done alone (AC-H04).
- Short coexistence note: CLI unchanged; DualAuth live = Phase 2.

## Out of scope
- Per-family multi-service fleet · MCP ChatGPT Skill · journals Supabase · live DualAuth

## Verified current state (as-of-P3)
- HOST-01 / HOST-02: **Present**
- Railway project **Capybara** + service **host**: **Present** (MCP create + CLI deploy)
- Remote health: **Present** — `https://host-production-54a9d4ce.up.railway.app/health` → 200 `{"ok":true}`

## Acceptance Criteria
- [x] Topology documented: 1 project Capybara + 1 service (AC-H06)
- [x] Remote health returns OK on deployed service (AC-H01)
- [x] Explicit residual label if only local health proven — then AC-H01 not Done (honesty docs; remote Present)
- [x] npm test alone not claimed as Phase 1 Done (AC-H04)

## Точки в коде
- HOST-01/02 artifacts; Railway MCP create + `railway up` · ids in arch `03-env-verify-deploy-residual.md`

## Dependencies
HOST-01 Done · HOST-02 Done.

## Technical subtasks

| ID | Folder | Кратко | Status |
|----|--------|--------|--------|
| t01 | task-scr-capybara-t01-topology-note | Topology note AC-H06 | 🟢 Done |
| t02 | task-scr-capybara-t02-deploy-via-packaging | Deploy via HOST-02 packaging | 🟢 Done |
| t03 | task-scr-capybara-t03-remote-health-proof | Remote health AC-H01 | 🟢 Done |
| t04 | task-scr-capybara-t04-residual-honesty | Residual honesty AC-H04 | 🟢 Done |
| t05 | task-scr-capybara-t05-coexistence-note | CLI residual; DualAuth Phase 2 | 🟢 Done |

## Validation Gate
- [x] Remote health OK (Present)
- [x] Topology documented
- [x] `cd capybara && npm test` → **431 passing** (2026-11-21T13:13:38Z)
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-HOST-03-railway-live-health.md`](./story-acceptance-gate-STORY-SCR-CAPY-HOST-03-railway-live-health.md) **PASS**
