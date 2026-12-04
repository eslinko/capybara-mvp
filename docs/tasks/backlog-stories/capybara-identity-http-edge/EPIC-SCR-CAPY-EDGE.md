# EPIC-SCR-CAPY-EDGE — Identity HTTP edge on host (Phase 2)

> **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md)  
> **Architecture:** [`../../architecture/08-identity-http-edge-on-host/00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 2  
> **Materialized:** `2026-11-22T11:17:55Z`

## Goal

Mount Phase 2 identity HTTP edge on the same Railway/`npm start` host: `/auth/*` (challenge → verify → session → logout), bootstrap with separate `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS`, gated `profile.self` via DualAuthGate→RoleGate/CatalogAlias, operator manual + live-proof honesty. Not Express CRUD product API.

## Stories

EDGE-01…09 Done (Residual honesty) · EDGE-10 draft held · EDGE-11/12 Connector adapter Story-wave Todo Soft≠Live — see package INDEX. Pipeline for 11/12 **Absent** (name≠create epic trees this wave).

| Key | Title | Status |
|-----|-------|--------|
| EDGE-01…06 | Identity HTTP edge + dotenv + manual | 🟢 Done |
| EDGE-07 | Auth user retest clean | 🟢 Done → [pipeline](../../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean/) · pkg-000083 · OPEN residual → EDGE-10 |
| EDGE-08 | Membership + invite survive redeploy | 🟢 Done (Residual continued) |
| EDGE-09 | Live ACL `profile.self` proof | 🟢 Done (Residual continued) |
| EDGE-10 | Auth clean live proof | 🔵 Todo (draft Residual held · tip no flip) → [STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md](STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md) |
| EDGE-11 | Connector CORS on `/auth/challenge|verify` | 🔵 Todo Soft≠Live → [STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md](STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md) |
| EDGE-12 | Connector Origin → SIWE domain/URI | 🔵 Todo Soft≠Live → [STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md](STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md) |

## Operator / arch locks

| Topic | Decision |
|-------|----------|
| Process | Same `npm start` / one host service |
| Compose | Identity module beside thin health (arch DP2-B) |
| Namespace | `/auth/*` + `/v1/capabilities/…` probe `profile.self` |
| Session | `Authorization: Bearer` |
| Membership | In-memory MVP; redeploy → re-bootstrap residual |
| Env | `SUPABASE_URL` / `SUPABASE_SECRET_KEY` (+ optional service_role alias) / `CAPY_BEARER_SECRET` / `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS` / `PORT` |
| Host `.env` load | Entry uses `CAPYBARA_DOTENV_PATH` + dotenv (CLI path SSOT); no overwrite of existing `process.env`; EDGE-05 |
| Bootstrap `familyId` | Host generates when omitted (arch U4 default at materialize) |
| REQ-09/10 | Live Supabase body / MetaMask POC = sibling REQs (OOS this epic body) |

## Out of epic

Live `@supabase/supabase-js` implement (REQ-09) · MetaMask terminal POC body (REQ-10) · journals→Supabase · MCP/Skill · Express CRUD · custody/money-sign · address rebind.
