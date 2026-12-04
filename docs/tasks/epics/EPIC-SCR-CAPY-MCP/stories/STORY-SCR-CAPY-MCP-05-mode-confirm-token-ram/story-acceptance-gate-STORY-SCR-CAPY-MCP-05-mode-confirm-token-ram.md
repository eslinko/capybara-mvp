# Story acceptance gate — STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram

- **Story:** CAPY_MODE + confirm_token RAM TTL
- **Package:** `pkg-000110-20261127-capy-mcp-05-mode-confirm-token-ram.yaml`
- **Result:** **PASS** (Soft≠Live · ≠ invent Phase 4 Done / Live Pass / Redis durable)
- **Date:** 2026-11-27T22:17:33Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **640** passing · MCP-05 harness **5/5** · MCP-04 **4/4**
- **Lock:** Soft≠Live · ConfirmTokenStore RAM TTL 300s · two-phase confirm_token · ≠ invent Redis/DB · ≠ invent Phase 4 Done

Soft Present: `host/mcp/confirmTokenStore.js` · `actionInvoker.js` Phase A/B · Soft unit `tests/unit/mcp05-mode-confirm-token-ram.test.js`.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| Mock default does not move live funds Soft (AC-M06) | **PASS** | Soft CAPY_MODE mock · actionNeedsConfirmToken · Soft unit t03 |
| Paths that would require TTY/`confirmPayment` require preview + valid `confirm_token` Soft | **PASS** | Soft Phase A mint · Phase B consume · Soft unit t02 |
| Reality money-class requires confirm_token Soft | **PASS** | Soft actions 2/3/6 always · 4/7 + advance.issue in gfl_reality Soft unit t03 |
| Token is RAM TTL 300s; invalid/expired/missing → deny commit | **PASS** | Soft DEFAULT_TTL_MS=300_000 · Soft unit t01/t04 |
| No invent durable confirm store beyond RAM TTL lock | **PASS** | Soft backend=ram only · redis/postgres ctor throw Soft unit t05 |

## OPEN

0 TASKED · Soft≠Live residual (MCP-07 Live Pass deferred · ≠ Phase 4 Done).

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
