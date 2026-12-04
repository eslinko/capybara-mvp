# STORY-SCR-CAPY-HOST-03 — Railway topology + live health

## Meta
- **Key:** `STORY-SCR-CAPY-HOST-03-railway-live-health`
- **Epic:** `EPIC-SCR-CAPY-HOST`
- **Status:** 🟢 Done (P3 2026-11-21T13:13:38Z · pkg-000066 · gate PASS · remote health Present · await OP P4/P8)
- **Parent REQ:** [`../../requirements/07-railway-family-host.md`](../../requirements/07-railway-family-host.md) AC-H01 · AC-H04 · AC-H06 · §2 Topology
- **Architecture:** [`../../architecture/07-railway-family-host/03-env-verify-deploy-residual.md`](../../architecture/07-railway-family-host/03-env-verify-deploy-residual.md) · [`00-overview.md`](../../architecture/07-railway-family-host/00-overview.md)
- **Depends:** HOST-01, HOST-02
- **Execution skill:** `devops-engineer`
- **Materialized:** `2026-11-21T12:48:46Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-03-railway-live-health/`](../../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-03-railway-live-health/) · APPLY `2026-11-21T13:06:55Z`

## Scope
- Document/operate MVP topology: one Railway project **Capybara** + one host service (AC-H06).
- Deploy (Railway MCP or CLI) using HOST-02 packaging; prove **remote** `GET /health` OK (AC-H01).
- Local `npm start` + curl = residual / prep — not Phase 1 Done alone (AC-H04).
- Short coexistence note: CLI unchanged; DualAuth live = Phase 2.

## Out of scope
- Per-family multi-service fleet · MCP ChatGPT Skill · journals Supabase · live DualAuth

## Verified current state
- Railway product host: **Present** (project Capybara + service host · remote `/health` 200)
- Packaging/entry: HOST-01/02 Present

## Acceptance Criteria
- [x] Topology documented: 1 project Capybara + 1 service (AC-H06)
- [x] Remote health returns OK on deployed service (AC-H01)
- [x] Explicit residual label if only local health proven — then AC-H01 not Done
- [x] npm test alone not claimed as Phase 1 Done (AC-H04)

## Точки в коде
- HOST-01/02 artifacts; Railway MCP (`create-project` / deploy) — no invent project id until create

## Dependencies
HOST-01, HOST-02.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Topology note | One project Capybara + one service (AC-H06). **Arch:** [`00-overview.md`](../../../architecture/07-railway-family-host/00-overview.md) |
| t02 | Deploy via packaging | Use Dockerfile/`railway.toml` from HOST-02 |
| t03 | Remote health proof | `GET /health` OK on public/private Railway URL (AC-H01) |
| t04 | Residual honesty | Local-only = not Phase 1 Done (AC-H04) |
| t05 | Coexistence note | CLI residual; DualAuth = Phase 2 |

## Validation Gate
- [x] Remote health OK (Present · 2026-11-21T13:13:38Z)
- [x] Topology documented
- [x] `cd capybara && npm test` → **431 passing**
