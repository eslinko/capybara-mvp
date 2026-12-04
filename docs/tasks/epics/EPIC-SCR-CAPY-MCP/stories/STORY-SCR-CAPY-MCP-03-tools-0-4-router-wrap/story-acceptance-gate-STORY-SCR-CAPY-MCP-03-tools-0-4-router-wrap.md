# Story acceptance gate — STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap

- **Story:** Tools 0–4 router wrap; 51/52 non-tools
- **Package:** `pkg-000108-20261127-capy-mcp-03-tools-0-4-router-wrap.yaml`
- **Result:** **PASS** (Soft≠Live · ≠ invent Phase 4 Done / Live Pass)
- **Date:** 2026-11-27T22:00:13Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **631** passing · MCP-03 harness **7/7**
- **Lock:** Soft≠Live · actionInvoker isolated env · no bare `router.route` · exclude 51/52 · ≠ invent Phase 4 Done

Soft Present: `host/mcp/toolRegistry.js` · `actionInvoker.js` · wired into `mcpHttp.js` Soft · Soft unit `tests/unit/mcp03-tools-0-4-router-wrap.test.js`.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| Tools for actions 0–4 callable Soft (parent + auth from MCP-02) with CLI-equivalent semantics (AC-M01 partial) | **PASS** | Soft family.check + Action ctor Soft 1–4 · parent gate Soft |
| Invoker uses isolated env + Action ctor (or helper) — not process.env mutation | **PASS** | executeFamilyAction · parallel Soft harness |
| Tool registry does not include 51/52 or browser mint (AC-M04) | **PASS** | assertNoExcludedToolsRegistered Soft |
| No Express family CRUD invent as product contract | **PASS** | Soft≠Live lock · Action wrap only |

## OPEN

0 TASKED · Soft≠Live residual (confirm MCP-05 · debt MCP-04 · Live Pass MCP-07 deferred).

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
