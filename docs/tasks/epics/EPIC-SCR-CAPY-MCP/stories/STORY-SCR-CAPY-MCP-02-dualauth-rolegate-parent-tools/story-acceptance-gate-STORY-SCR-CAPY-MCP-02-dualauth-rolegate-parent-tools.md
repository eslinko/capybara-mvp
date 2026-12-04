# Story acceptance gate — STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools

- **Story:** DualAuth → RoleGate on tools; parent-only
- **Package:** `pkg-000107-20261127-capy-mcp-02-dualauth-rolegate-parent-tools.yaml`
- **Result:** **PASS** (Soft≠Live · ≠ invent Live Pass / REQ-08 Accept · ≠ Phase 4 Done)
- **Date:** 2026-11-27T21:53:33Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **624** passing · MCP-02 harness **7/7**
- **Lock:** Soft≠Live · DualAuth → parent → CatalogAlias→RoleGate · Live ACL Residual → MCP-07

Soft Present: `mcpToolGate.js` · `mcpToolRegistry.js` parent-only · wired into `mcpHttp.js` Soft stubs · Action invoke OOS MCP-03/04.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| Unauth tool invocation denied (AC-M02) Soft unit | **PASS** | mcp02 Soft unit |
| Gate order DualAuth → CatalogAlias → RoleGate; parent required (AC-M03) Soft | **PASS** | authorizeMcpToolCall Soft |
| No child tool grants registered (AC-M05) | **PASS** | PARENT_ONLY_MCP_TOOLS · child Bearer deny |
| Negative: client/chat privilege claim does not grant (AC-M08) | **PASS** | void clientClaimedRole Soft |
| Live Pass not invented — residual honesty → MCP-07 | **PASS** | Soft≠Live lock |

## OPEN

0 TASKED · Soft≠Live residual (Live Pass / REQ-08 / MCP-07 · Action invoke MCP-03/04 deferred).

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
