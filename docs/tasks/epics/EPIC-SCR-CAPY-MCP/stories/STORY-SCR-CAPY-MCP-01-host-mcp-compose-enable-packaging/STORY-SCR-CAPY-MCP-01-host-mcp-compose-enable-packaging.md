# STORY-SCR-CAPY-MCP-01 — Host MCP compose `/mcp` + enable + packaging

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done (P3 2026-11-27T21:45:34Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md) §5 · packaging
- **Architecture:** [`../../../../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md`](../../../../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md) · [`03-…`](../../../../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md) · [`00-overview.md`](../../../../../architecture/13-mcp-family-tools-and-skill/00-overview.md)
- **Proposal:** [`../../../../../analysis/proposal-mcp-stories-2026-11-27.md`](../../../../../analysis/proposal-mcp-stories-2026-11-27.md) C1–C3
- **Depends:** — (HOST/EDGE Soft Present)
- **Blocks:** MCP-02…
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`
- **Package:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging`
- **Scaffolded:** `2026-11-27T21:42:05Z`
- **Closed:** `2026-11-27T21:45:34Z`
- **Lock:** Soft≠Live · `/mcp` · `CAPY_MCP_ENABLED=1` · `@modelcontextprotocol/sdk` · `host/mcp/` · ≠ invent Live Pass / Live Deploy Done (MCP-07) · ≠ Phase 4 Done

## Scope
- Compose **in-process** MCP HTTP/SSE (Streamable) on the same host as `createHostServer` / `npm start`.
- Mount path **`/mcp`** (OP lock).
- Enable only when **`CAPY_MCP_ENABLED=1`**; otherwise fail-closed (surface not mounted / not served).
- `GET /health` remains open without DualAuth.
- MCP SDK runtime deps packaged into the **same** Railway host image (Git ownership ≠ image packaging).
- No second money microservice.

## Out of scope
- Tool catalog / DualAuth gate wiring (MCP-02+)
- Confirm token · Skill pack · Live Pass invent
- Exact MCP SDK semver pin as Done contract alone (pin at implement landed `^1.32.2` Soft)

## Verified current state (Code Facts post-P3)
- MCP server / `host/mcp/mcpHttp.js` **Present Soft**
- Host compose: auth → invite → connector → optional sign → capability → **MCP(when enable)** → health
- `@modelcontextprotocol/sdk` **Present** in `@capybara/core` deps (`^1.32.2`)

## Acceptance Criteria
- [x] With `CAPY_MCP_ENABLED=1`, host serves MCP at `/mcp` (HTTP/SSE class) in-process
- [x] Without enable (absent/false): MCP surface fail-closed (not mounted)
- [x] `GET /health` still 200 open without DualAuth
- [x] Soft packaging: MCP runtime deps included for production `npm start` image path (HOST-02 class)
- [x] No parallel money HTTP CRUD invent as product API

## Точки в коде
- [`../../../../../../host/mcp/mcpHttp.js`](../../../../../../host/mcp/mcpHttp.js)
- [`../../../../../../host/server.js`](../../../../../../host/server.js)
- [`../../../../../../host/start.js`](../../../../../../host/start.js)
- [`../../../../../../Dockerfile`](../../../../../../Dockerfile)
- [`../../../../../../packages/core/package.json`](../../../../../../packages/core/package.json)
- Soft unit: `capybara/tests/unit/mcp01-host-mcp-compose-enable-packaging.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-mcp-http-surface | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-enable-gate-capy-mcp-enabled | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-wire-server-mcp-step | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-mcp-sdk-streamable-adapter | 🟢 Done · P4 **Pass** |
| t05 | task-scr-capybara-t05-packaging-image-deps | 🟢 Done · P4 **Pass** |
| t06 | task-scr-capybara-t06-unit-enable-on-off-health | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t06 Done · Soft AC PASS
- Soft≠Live · Live Deploy ≠ Done (MCP-07) · ≠ Phase 4 Done
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md`](./story-acceptance-gate-STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md) **PASS** · Date 2026-11-27T21:45:34Z · npm 617

## Handoff
P3 Execute Done `2026-11-27T21:45:34Z` · tip pkg-000106 · gate PASS · **P4 PASS** · OPEN=0 · npm 617 · Soft≠Live. VAL does not advance phases.
