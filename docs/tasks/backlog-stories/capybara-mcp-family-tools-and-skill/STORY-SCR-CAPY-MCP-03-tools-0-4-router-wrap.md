# STORY-SCR-CAPY-MCP-03 — Tools 0–4 router wrap; 51/52 non-tools

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft (P3 `2026-11-27T22:00:13Z` · pkg-000108 · gate PASS · source retained) · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) §3.1–3.2 · §5 wrap · AC-M01 (partial) · AC-M04
- **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md)
- **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) C8–C9
- **Depends:** MCP-02
- **Blocks:** MCP-04, MCP-05
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T21:27:20Z`
- **Deepened:** `2026-11-27` (tech solution + subtasks)
- **P1.3 picks:** `host/mcp/toolRegistry.js` · `host/mcp/actionInvoker.js` · **no** bare `router.route` on HTTP · lazy config bootstrap

## Scope
- Register MCP tools: `family.check`, `capy.sweep`, `payout.daily`, `pool.charge`, `activity.validate_payout` (USER-MANUAL actions **0–4**).
- Execution via wrap of **`CapybaraRouter` / `@capybara/core` Action classes** (same semantics as CLI) — not subprocess CLI, not parallel Express money API.
- Actions **51/52** and browser mint **not** exposed as family MCP tools (AC-M04).
- Arg JSON Schema must match USER-MANUAL semantics; do not invent alternate money fields beyond manual/REQ.

## Out of scope
- Debt/advance tools (MCP-04)
- Confirm two-phase store (MCP-05) — invoker must accept injectable `confirmFn`/`isTty` hooks for later wire
- Child tools · 51/52 as tools

## Technical solution

**Critical as-is:** `CapybaraRouter.route(action)` ([`CapybaraRouter.js`](../../../../packages/core/src/CapybaraRouter.js)) takes only a number; [`actions/index.js`](../../../../packages/core/src/actions/index.js) reads **`process.env.CAPYBARA_*`**. Parallel HTTP calls mutating `process.env` race. `confirmPayment` ([`confirmPayment.js` L48–54](../../../../packages/core/src/daily-payments/confirmPayment.js)) throws **`TTY_REQUIRED`** when `!isTty` — headless host breaks actions 2/3/6 even in mock.

**Lock — `actionInvoker` (not bare `router.route`):**

1. `host/mcp/toolRegistry.js` — register only REQ §3.1–3.2 tool_ids; **exclude** 51/52 / browser mint.
2. `host/mcp/actionInvoker.js`:
   - Bootstrap: `CAPYBARA_LAZY_CONFIG=1` + `loadAndValidateConfig(env, { exitOnError: false })` (unit router pattern); shared `CapybaraRouter` after `initialize()`.
   - Per call: build **isolated `env` object** from tool args → USER-MANUAL `CAPYBARA_*` names; construct `new XxxAction(router, { …, env, isTty: true, confirmFn })` (or thin core helper `executeFamilyAction({ action, env, confirmFn, isTty })`) — **never** mutate global `process.env` for args.
3. Map: `family.check`→0 · `capy.sweep`→1 · `payout.daily`→2 · `pool.charge`→3 · `activity.validate_payout`→4.
4. Confirm hooks stubbed for MCP-05 (preview/token later); this story Soft-callable with injectable affirm confirmFn in unit only.
5. No Express money CRUD.

## Verified current state
- CLI: [`../../../../cli/capybara.js`](../../../../cli/capybara.js) → `router.route(action)` (env-driven)
- Router: [`../../../../packages/core/src/CapybaraRouter.js`](../../../../packages/core/src/CapybaraRouter.js) — `route(action)` number-only
- Actions: [`../../../../packages/core/src/actions/index.js`](../../../../packages/core/src/actions/index.js) — actionMap 0–4,6,7,51,52; process.env reads
- Action ctors accept `options`/`env`/`confirmFn`/`isTty` Soft Present (Sweep/Daily/Charge/Activity…)
- `confirmPayment` TTY gate: Present L48–54
- Host imports of Router: **Absent** under `host/`
- MCP tool registrations: **Absent**

## Acceptance Criteria
- [x] Tools for actions 0–4 callable Soft (parent + auth from MCP-02) with CLI-equivalent semantics (AC-M01 partial)
- [x] Invoker uses isolated env + Action ctor (or helper) — not process.env mutation for parallel safety
- [x] Tool registry does not include 51/52 or browser mint (AC-M04)
- [x] No Express family CRUD invent as product contract

## Точки в коде
- [`../../../../cli/capybara.js`](../../../../cli/capybara.js)
- [`../../../../packages/core/src/CapybaraRouter.js`](../../../../packages/core/src/CapybaraRouter.js)
- [`../../../../packages/core/src/actions/index.js`](../../../../packages/core/src/actions/index.js)
- [`../../../../packages/core/src/daily-payments/confirmPayment.js`](../../../../packages/core/src/daily-payments/confirmPayment.js)
- USER-MANUAL [`../../manuals/USER-MANUAL.md`](../../manuals/USER-MANUAL.md)
- Target: `host/mcp/toolRegistry.js` · `host/mcp/actionInvoker.js` — name ≠ create until implement

## Dependencies
MCP-02

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | `toolRegistry` 0–4 | Register REQ tool_ids; exclude 51/52. **Arch:** [`02-tools-router-wrap-and-confirm.md`](../../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) |
| t02 | `actionInvoker` isolated env | Action ctor / `executeFamilyAction`; **no** bare `router.route`; no process.env mutate |
| t03 | Lazy config bootstrap | `CAPYBARA_LAZY_CONFIG` + `exitOnError: false` for host MCP runtime |
| t04 | Arg→`CAPYBARA_*` map | Minimal schema from USER-MANUAL for actions 0–4 |
| t05 | Soft units | Per tool_id Soft + assert 51/52 absent from registry |

## Validation Gate
- Soft unit per tool_id 0–4 class + assert 51/52 absent from registry
- Parallel Soft harness: two calls distinct env without cross-talk

## Handoff
P3 Execute Done `2026-11-27T22:00:13Z` · tip pkg-000108 · gate PASS · OPEN=0 · npm 631 · Soft≠Live · await OP P4 · source retained.
