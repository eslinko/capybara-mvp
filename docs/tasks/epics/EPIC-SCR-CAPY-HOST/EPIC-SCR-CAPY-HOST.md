# EPIC-SCR-CAPY-HOST — Railway family host (Phase 1)

> **Профиль:** railway-host · **Префикс story:** `STORY-SCR-CAPY-HOST-01..03`  
> **Backlog source:** [EPIC-SCR-CAPY-HOST.md](../../backlog-stories/capybara-railway-host/EPIC-SCR-CAPY-HOST.md)  
> **Parent REQ:** [`../../../requirements/07-railway-family-host.md`](../../../requirements/07-railway-family-host.md)  
> **Architecture:** [`../../../architecture/07-railway-family-host/00-overview.md`](../../../architecture/07-railway-family-host/00-overview.md)  
> **Active pkg (HOST-03 P3 Done 2026-11-21T13:13:38Z):** `pkg-000066-20261121-capy-host-03-railway-live-health`

## Зачем

Deployable thin family host on Railway: `node:http` + `GET /health` + `npm start` + Dockerfile/`railway.toml` + one project **Capybara** / one service; remote health OK. DualAuth live = Phase 2.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [HOST-01 — Thin host entry + health](stories/STORY-SCR-CAPY-HOST-01-host-entry-health/STORY-SCR-CAPY-HOST-01-host-entry-health.md) | — | pipeline | 🟢 Done (pkg-000064-20261121-capy-host-01-host-entry-health · P3 2026-11-21T12:57:31Z) |
| 02 | [HOST-02 — Packaging Dockerfile + railway.toml](stories/STORY-SCR-CAPY-HOST-02-packaging/STORY-SCR-CAPY-HOST-02-packaging.md) | HOST-01 | pipeline | 🟢 Done (pkg-000065-20261121-capy-host-02-packaging · P3 2026-11-21T13:02:56Z) |
| 03 | [HOST-03 — Railway topology + live health](stories/STORY-SCR-CAPY-HOST-03-railway-live-health/STORY-SCR-CAPY-HOST-03-railway-live-health.md) | HOST-02 | pipeline | 🟢 Done (pkg-000066-20261121-capy-host-03-railway-live-health · P3 2026-11-21T13:13:38Z) |

## Epic Goal

- [x] Thin host entry + health (modules + tests)
- [x] Packaging Dockerfile + railway.toml
- [x] Railway topology + live health

## Operator locks

Thin `node:http` shell · `GET /health` · `npm start` · path `capybara/host/` · Dockerfile + `railway.toml` · one Capybara project/service.

## Out of epic

Live DualAuth / wallet UI · MCP/Skill · journals→Supabase · multi-family fleet · Express CRUD product API.

## Порядок

01 → 02 → 03.
