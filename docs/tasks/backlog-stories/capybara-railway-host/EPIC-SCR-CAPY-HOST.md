# EPIC-SCR-CAPY-HOST — Railway family host (Phase 1)

> **Parent REQ:** [`../../requirements/07-railway-family-host.md`](../../requirements/07-railway-family-host.md)  
> **Architecture:** [`../../architecture/07-railway-family-host/00-overview.md`](../../architecture/07-railway-family-host/00-overview.md)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 1  
> **Materialized:** `2026-11-21T12:48:46Z`

## Goal

Deployable thin family host on Railway: `node:http` + `GET /health` + `npm start` + Dockerfile/`railway.toml` + one project **Capybara** / one service; remote health OK. DualAuth live = Phase 2.

## Stories

HOST-01 → HOST-02 → HOST-03 — see package INDEX.

## Operator decisions (locked)

| Topic | Decision |
|-------|----------|
| Entry | Thin host shell + health (arch DP1-B) |
| Stack | Node `http` (no Express CRUD product) |
| Path | Logical `capybara/host/` (materialize default) |
| Packaging | Dockerfile + committed thin `railway.toml` |
| Topology | One Railway project Capybara + one service |

## Out of epic

Live DualAuth / wallet UI · MCP/Skill · journals→Supabase · multi-family fleet · Express CRUD product API.
