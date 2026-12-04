# Package INDEX — capybara-railway-host

**Epic:** [EPIC-SCR-CAPY-HOST.md](EPIC-SCR-CAPY-HOST.md)  
**Parent REQ:** [`../../requirements/07-railway-family-host.md`](../../requirements/07-railway-family-host.md)  
**Architecture:** [`../../architecture/07-railway-family-host/00-overview.md`](../../architecture/07-railway-family-host/00-overview.md)  
**Materialized:** `2026-11-21T12:48:46Z`

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| HOST-01 | Thin host entry + health | Done (P3 2026-11-21T12:57:31Z) | — |
| HOST-02 | Packaging Dockerfile + railway.toml | tip Active (pkg-000065 · APPLY 2026-11-21T13:00:06Z) | HOST-01 |
| HOST-03 | Railway topology + live health | Todo | HOST-01, HOST-02 |

**Порядок:** 01 → 02 → 03.

**Operator lock:** thin `node:http` shell · `GET /health` · `npm start` · path `capybara/host/` · Dockerfile + `railway.toml` · one Capybara project/service.
