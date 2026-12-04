# Story acceptance gate — STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals

- **Story:** Debt + advance tools + journal side-effects
- **Package:** `pkg-000109-20261127-capy-mcp-04-debt-advance-tools-journals.yaml`
- **Result:** **PASS** (Soft≠Live · ≠ invent Phase 4 Done / Live Pass / REQ-12 Accept)
- **Date:** 2026-11-27T22:09:21Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **635** passing · MCP-04 harness **4/4**
- **Lock:** Soft≠Live · actionInvoker isolated env · debt/advance REQ §3.3–3.4 · ≠ invent REQ-12 Accept / Phase 4 Done

Soft Present: `host/mcp/toolRegistry.js` (extend) · `actionInvoker.js` cases 6/7 · `mcpHttp.js` family supersede Soft · Soft unit `tests/unit/mcp04-debt-advance-tools-journals.test.js`.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| All listed debt/advance tool_ids representable Soft with parent allow (AC-M01 complete with MCP-03) | **PASS** | Soft registry 12 debt + 5 advance · parent gate Soft `debt.create` · advance.* RoleGate residual Soft≠Live honest |
| Journal side-effects match CLI logical journals Soft (AC-M10) | **PASS** | Soft MCP create → same DebtLedgerAction ndjson · show card parity Soft |
| No invent alternate debt/advance math | **PASS** | Soft≠Live lock · Action wrap only |
| Uses same actionInvoker isolated-env path as MCP-03 | **PASS** | executeFamilyAction · DebtLedgerAction / AdvanceLedgerAction + options.env Soft |

## OPEN

0 TASKED · Soft≠Live residual (confirm MCP-05 · advance.* CatalogAlias residual · child repay deferred · REQ-12 Accept not invent · ≠ Phase 4 Done).

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
