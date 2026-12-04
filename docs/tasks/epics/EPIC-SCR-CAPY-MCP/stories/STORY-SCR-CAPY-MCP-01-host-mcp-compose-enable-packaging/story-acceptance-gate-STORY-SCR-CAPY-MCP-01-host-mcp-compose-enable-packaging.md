# Story acceptance gate — STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging

- **Story:** Host MCP compose `/mcp` + enable + packaging
- **Package:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging.yaml`
- **Result:** **PASS** (Soft≠Live · ≠ invent Live Pass / Live Deploy Done · ≠ Phase 4 Done)
- **Date:** 2026-11-27T21:45:34Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **617** passing · MCP-01 harness **6/6**
- **Lock:** Soft≠Live · `/mcp` · `CAPY_MCP_ENABLED=1` · `@modelcontextprotocol/sdk` ^1.32.2

Soft Present: `host/mcp/mcpHttp.js` · enable gate · server compose · SDK Streamable · Dockerfile packaging · Soft unit enable on/off + health.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| With `CAPY_MCP_ENABLED=1`, host serves MCP at `/mcp` (HTTP/SSE class) in-process | **PASS** | initialize Soft · `mcpHttp.js` + `server.js` |
| Without enable (absent/false): MCP surface fail-closed (not mounted) | **PASS** | enable absent → 404 not_found |
| `GET /health` still 200 open without DualAuth | **PASS** | Soft unit on/off |
| Soft packaging: MCP runtime deps included for production `npm start` image path (HOST-02 class) | **PASS** | core deps + Dockerfile |
| No parallel money HTTP CRUD invent as product API | **PASS** | no Express money CRUD · Soft≠Live |

## OPEN

0 TASKED · Soft≠Live residual (tools DualAuth MCP-02+ · Live Deploy / MCP-07 deferred).

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
