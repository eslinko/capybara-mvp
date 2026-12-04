# STORY-SCR-CAPY-MCP-03 — Tools 0–4 router wrap; 51/52 non-tools

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done (P3 2026-11-27T22:00:13Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md) §3.1–3.2 · §5 wrap · AC-M01 partial · AC-M04
- **Architecture:** [`../../../../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../../../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md)
- **Proposal:** [`../../../../../analysis/proposal-mcp-stories-2026-11-27.md`](../../../../../analysis/proposal-mcp-stories-2026-11-27.md) C8–C9
- **Depends:** MCP-02 Soft Present
- **Blocks:** MCP-04, MCP-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md`
- **Package:** `pkg-000108-20261127-capy-mcp-03-tools-0-4-router-wrap`
- **Scaffolded:** `2026-11-27T21:56:23Z`
- **Closed:** `2026-11-27T22:00:13Z`
- **Lock:** Soft≠Live · actionInvoker isolated env · no bare `router.route` · exclude 51/52 · ≠ invent Phase 4 Done

## Scope
- Register MCP tools: `family.check`, `capy.sweep`, `payout.daily`, `pool.charge`, `activity.validate_payout` (USER-MANUAL actions **0–4**).
- Execution via wrap of **`CapybaraRouter` / `@capybara/core` Action classes** — not subprocess CLI, not parallel Express money API.
- Actions **51/52** and browser mint **not** exposed as family MCP tools (AC-M04).
- Arg JSON Schema must match USER-MANUAL semantics; do not invent alternate money fields beyond manual/REQ.

## Out of scope
- Debt/advance tools (MCP-04)
- Confirm two-phase store (MCP-05) — invoker accepts injectable `confirmFn`/`isTty` hooks for later wire
- Child tools · 51/52 as tools

## Verified current state (Code Facts post-P3)
- MCP-02 Soft Present — `mcpToolGate.js` · `mcpToolRegistry.js` gate stubs
- MCP-03 Soft Present — `host/mcp/toolRegistry.js` · `actionInvoker.js` · wired in `mcpHttp.js`
- Soft unit: `tests/unit/mcp03-tools-0-4-router-wrap.test.js`

## Acceptance Criteria
- [x] Tools for actions 0–4 callable Soft (parent + auth from MCP-02) with CLI-equivalent semantics (AC-M01 partial)
- [x] Invoker uses isolated env + Action ctor (or helper) — not process.env mutation for parallel safety
- [x] Tool registry does not include 51/52 or browser mint (AC-M04)
- [x] No Express family CRUD invent as product contract

## Точки в коде
- [`../../../../../../host/mcp/toolRegistry.js`](../../../../../../host/mcp/toolRegistry.js)
- [`../../../../../../host/mcp/actionInvoker.js`](../../../../../../host/mcp/actionInvoker.js)
- [`../../../../../../host/mcp/mcpHttp.js`](../../../../../../host/mcp/mcpHttp.js)
- Soft unit: `capybara/tests/unit/mcp03-tools-0-4-router-wrap.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-tool-registry-0-4 | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-action-invoker-isolated-env | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-lazy-config-bootstrap | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-arg-capybara-env-map | 🟢 Done · P4 **Pass** |
| t05 | task-scr-capybara-t05-soft-units-0-4-exclude-51-52 | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t05 Done · Soft AC PASS
- Soft≠Live · ≠ invent Phase 4 Done
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md`](./story-acceptance-gate-STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md) **PASS** · Date 2026-11-27T22:00:13Z · npm 631

## Handoff
P3 Execute Done `2026-11-27T22:00:13Z` · tip pkg-000108 · gate PASS · **P4 PASS** · OPEN=0 · npm 631 · Soft≠Live. VAL does not advance phases.
