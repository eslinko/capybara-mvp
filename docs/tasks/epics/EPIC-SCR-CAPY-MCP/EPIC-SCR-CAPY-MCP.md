# EPIC-SCR-CAPY-MCP — MCP family tools + thin Skill (Phase 4)

> **Профиль:** mcp-family-tools · **Префикс story:** `STORY-SCR-CAPY-MCP-01..07`  
> **Backlog source:** [EPIC-SCR-CAPY-MCP.md](../../backlog-stories/capybara-mcp-family-tools-and-skill/EPIC-SCR-CAPY-MCP.md)  
> **Parent REQ:** [`../../../requirements/13-mcp-family-tools-and-skill.md`](../../../requirements/13-mcp-family-tools-and-skill.md)  
> **Architecture:** [`../../../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../../../architecture/13-mcp-family-tools-and-skill/00-overview.md)  
> **Proposal:** [`../../../analysis/proposal-mcp-stories-2026-11-27.md`](../../../analysis/proposal-mcp-stories-2026-11-27.md) (**Approved**)  
> **Active pkg (MCP-07 P3 Done Soft 2026-11-28T07:25:03Z):** `pkg-000112-20261127-capy-mcp-07-live-tool-pass-honesty`  
> **Scaffolded:** `2026-11-27T21:42:05Z` · MCP-01…07 Soft Done · Soft≠Live · MCP-07 Residual · await OP P4

## Зачем

MCP tool surface on the same Railway Capybara host as REQ-07/08 so a thin Skill/MCP client can run USER-MANUAL actions with DualAuth + parent RoleGate — without keys in chat, without a second money microservice. Soft≠Live: unit ≠ Phase 4 Done / Live Pass invent.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [MCP-01 — Host MCP compose `/mcp` + enable + packaging](stories/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md) | — (HOST/EDGE Soft) | pkg-000106 Done Soft | 🟢 Done (P3 2026-11-27T21:45:34Z · Soft≠Live · await OP P4) |
| 02 | [MCP-02 — DualAuth→RoleGate parent tools](stories/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md) | soft MCP-01 | pkg-000107 Done Soft | 🟢 Done (P3 2026-11-27T21:53:33Z · Soft≠Live · await OP P4) |
| 03 | [MCP-03 — Tools 0–4 router wrap](stories/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md) | soft MCP-02 | pkg-000108 Done Soft | 🟢 Done (P3 2026-11-27T22:00:13Z · Soft≠Live · await OP P4) |
| 04 | [MCP-04 — Debt + advance tools](stories/STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals/STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md) | soft MCP-03 | pkg-000109 Done Soft | 🟢 Done (P3 2026-11-27T22:09:21Z · Soft≠Live · await OP P4) |
| 05 | [MCP-05 — CAPY_MODE + confirm_token RAM](stories/STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram/STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md) | soft MCP-03 | pkg-000110 Done Soft | 🟢 Done Soft (P3 2026-11-27T22:17:33Z · Soft≠Live) |
| 06 | [MCP-06 — Thin Skill + Bearer](stories/STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys/STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md) | soft MCP-02 | pkg-000111 Done Soft | 🟢 Done Soft (P3 2026-11-27T22:23:42Z · Soft≠Live) |
| 07 | [MCP-07 — Live tool Pass honesty](stories/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md) | soft MCP-01…06 | pkg-000112 Done Soft | 🟢 Done Soft (P3 2026-11-28T07:25:03Z · Soft≠Live · Residual · await OP P4) |

## Epic Goal

- [x] Host MCP compose `/mcp` + enable + packaging (MCP-01) · Soft≠Live Soft Done · ≠ Phase 4 Done
- [x] DualAuth→RoleGate on tools; parent-only (MCP-02) · Soft≠Live Soft Done · ≠ Phase 4 Done
- [x] Tools 0–4 router wrap; 51/52 non-tools (MCP-03) · Soft≠Live Soft Done · ≠ Phase 4 Done
- [x] Debt + advance tools + journals (MCP-04) · Soft≠Live Soft Done · ≠ Phase 4 Done
- [x] CAPY_MODE + confirm_token RAM TTL (MCP-05) · Soft≠Live Soft Done · ≠ Phase 4 Done
- [x] Thin Skill + Bearer; keys never (MCP-06) · Soft≠Live Soft Done · ≠ Phase 4 Done
- [x] Live tool Pass honesty Soft≠Live (MCP-07) · Soft Done · Residual · ≠ invent Live Pass / Phase 4 Done

## Operator locks

`host/mcp/` · path `/mcp` · `CAPY_MCP_ENABLED=1` else fail-closed · `@modelcontextprotocol/sdk` Streamable · same `npm start` image · DualAuth Bearer → RoleGate parent (MCP-02+) · Soft≠Live · no invent Live Pass / Live Deploy Done.

## Out of epic

Invent REQ-08/12/13 Accept · Express money CRUD · child tools · 51/52 as tools · invent Live Pass from Soft alone.

## Порядок

`01 → 02 → (03 ∥ 06) → 04 → 05 → 07`
