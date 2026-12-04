# EPIC-SCR-CAPY-WPROOF — Wallet address-proof client (Phase 2)

> **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md)  
> **Architecture:** [`../../architecture/10-wallet-address-proof-client/00-overview.md`](../../architecture/10-wallet-address-proof-client/00-overview.md)  
> **Crypto:** [`../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md`](../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 2  
> **Materialized:** `2026-11-24T07:51:39Z`

## Goal

Minimal non-custodial MetaMask-class address proof against live host identity edge (REQ-08): sign page + unique-token URL, dual-channel test (desktop extension + MetaMask in-app browser), terminal POC with `CAPY_POOL_ADDRESS`, operator manual + matrix. Not full family SPA, not MCP Skill body (Phase 4).

## Stories

WPROOF-01…09 Done · WPROOF-10 Connector launch + Sign retire Todo Soft≠Live — see package INDEX. Pipeline for 10 **Absent** (name≠create epic trees this wave).

| Key | Title | Status |
|-----|-------|--------|
| WPROOF-01…06 | Sign page + channels + POC + matrix | 🟢 Done · REQ-10 Accepted |
| WPROOF-07 | Sign page manual address entry | 🟢 Done (pkg-000087 · P3 2026-11-25T15:23:34Z) |
| WPROOF-08/09 | Sign POC debug + bootstrap assist | 🟢 Done (residual until WPROOF-10) |
| WPROOF-10 | `DOGESTONIA_CONNECTOR_URL` + retire Sign POC | 🔵 Todo Soft≠Live · option A → [STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md](STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md) |

**REQ-10 process:** Accepted `2026-11-24`. Target UX = Connector; Sign residual → WPROOF-10. Phase 2 Done **not** claimed. tip no flip 01…09.

## Operator / arch locks

| Topic | Decision |
|-------|----------|
| Host auth | Unchanged `/auth/challenge|verify` (EDGE Present; keep after WPROOF-10) |
| Sign residual | Exact challenge `message`; EIP-1193 `personal_sign` — retire UI in WPROOF-10 |
| Token URL | `/sign/{signToken}` residual until WPROOF-10 |
| Connector launch | `DOGESTONIA_CONNECTOR_URL` + `mode=platform-auth&platform=capybara` (WPROOF-10) |
| Pool env | `CAPY_POOL_ADDRESS` (public address only) |
| OOS Phase 2 Done | MCP URL handoff · ChatGPT-only · server `personal_sign` · ERC-1271 · full SPA |

## Out of epic

REQ-08/09 bodies · journals→Supabase · MCP/Skill implement · Express CRUD · custody/money-sign · address rebind.
