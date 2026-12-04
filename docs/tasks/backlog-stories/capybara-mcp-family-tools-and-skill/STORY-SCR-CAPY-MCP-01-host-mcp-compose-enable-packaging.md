# STORY-SCR-CAPY-MCP-01 — Host MCP compose `/mcp` + enable + packaging

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done (P3 2026-11-27T21:45:34Z) · gate PASS · OPEN=0 · Soft≠Live · await OP P4 · source retained
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) §5 · packaging
- **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md`](../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md) · [`03-…`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md) · [`00-overview.md`](../../architecture/13-mcp-family-tools-and-skill/00-overview.md)
- **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) C1–C3
- **Depends:** — (HOST/EDGE Soft Present)
- **Blocks:** MCP-02…
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-27T21:27:20Z`
- **Deepened:** `2026-11-27` (tech solution + subtasks)
- **P1.3 picks:** module `capybara/host/mcp/` · path `/mcp` · enable `CAPY_MCP_ENABLED=1` · SDK `@modelcontextprotocol/sdk` (pin at implement)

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
- Exact MCP SDK semver pin as Done contract (pin at implement; must land in image)

## Technical solution

In-process MCP beside existing identity edge — same pattern as `tryHandleCapabilityProbe` / `tryHandleInviteRequest`.

1. New logical tree **`capybara/host/mcp/`** (name ≠ create until implement): at minimum `mcpHttp.js` exporting `tryHandleMcpRequest(req, res, runtime, mcpRuntime)`.
2. Wire into [`host/server.js`](../../../../host/server.js) Promise chain **before** `handleHostRequest` (~L98–102), **only when** `env.CAPY_MCP_ENABLED === '1'`.
3. Path: `/mcp` (+ trailing slash). Foreign paths return `false` without writing `res`.
4. Transport: MCP Streamable HTTP/SSE via **`@modelcontextprotocol/sdk`** + thin adapter Node `IncomingMessage`/`ServerResponse` → SDK (raw `http`, **no Express**).
5. Packaging: add SDK so [`Dockerfile`](../../../../Dockerfile) `npm install --omit=dev` pulls it into the same image; CMD stays `npm start` (HOST-02 class). Git ownership ≠ image packaging.
6. Fail-closed: enable absent/false → MCP handler not in chain (or path not served); `/health` unchanged open.

Shared package diagram: arch-13 [`00-overview.md`](../../../architecture/13-mcp-family-tools-and-skill/00-overview.md). Downstream tool ACL / invoker = MCP-02+.

## Verified current state
- MCP server: **Absent** (REQ-13 §0)
- Host entry: Present — [`../../../../host/start.js`](../../../../host/start.js) (`createHostServer` / `listenHost`)
- Compose: [`../../../../host/server.js`](../../../../host/server.js) L36–121 — auth → invite → connector → optional sign → capability probe → health; **no MCP step**
- Dockerfile: Present — COPY `host/` + `packages/core`; `npm install --omit=dev --workspace=@capybara/core`; no MCP SDK today
- `@modelcontextprotocol/sdk`: **Absent** in tree

## Acceptance Criteria
- [x] With `CAPY_MCP_ENABLED=1`, host serves MCP at `/mcp` (HTTP/SSE class) in-process
- [x] Without enable (absent/false): MCP surface fail-closed (not mounted)
- [x] `GET /health` still 200 open without DualAuth
- [x] Soft packaging: MCP runtime deps included for production `npm start` image path (HOST-02 class)
- [x] No parallel money HTTP CRUD invent as product API

## Точки в коде
- [`../../../../host/server.js`](../../../../host/server.js) — compose chain L76–117
- [`../../../../host/start.js`](../../../../host/start.js) — production entry
- [`../../../../host/capabilityProbe.js`](../../../../host/capabilityProbe.js) — etalon `tryHandle*` boolean contract
- [`../../../../Dockerfile`](../../../../Dockerfile) — image install path
- Target: `capybara/host/mcp/mcpHttp.js` — **name ≠ create** until implement

## Dependencies
— (consume HOST/EDGE Soft Present)

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | `host/mcp/mcpHttp.js` surface | Path match `/mcp`; return false if foreign. **Arch:** [`01-components-mcp-transport-and-trust.md`](../../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md) |
| t02 | Enable gate | Mount only when `CAPY_MCP_ENABLED=1` inside `createHostServer` |
| t03 | Wire `server.js` | Insert MCP step before health fallback (~L98–102) |
| t04 | MCP SDK + Streamable adapter | `@modelcontextprotocol/sdk` + Node http adapter Soft; no Express |
| t05 | Packaging image deps | Ensure Dockerfile/install pulls SDK (Git≠image). **Arch:** [`03-…`](../../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md) |
| t06 | Unit enable on/off + health | Soft harness; health still open; enable false → no MCP |

## Validation Gate
- Soft unit/harness for enable on/off + health coexistence
- `cd capybara && npm test` green Soft
- Live Deploy ≠ Done (MCP-07)

## Handoff
P3 Execute Done `2026-11-27T21:45:34Z` · tip pkg-000106 · gate PASS · npm 617 · Soft≠Live · await OP P4 · source retained.
