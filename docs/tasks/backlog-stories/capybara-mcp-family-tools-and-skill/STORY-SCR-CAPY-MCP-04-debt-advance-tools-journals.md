# STORY-SCR-CAPY-MCP-04 — Debt + advance tools + journal side-effects

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft (P3 `2026-11-27T22:09:21Z` · pkg-000109 · gate PASS · OPEN=0) · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) §3.3–3.4 · §6 · AC-M01 (rest) · AC-M10
- **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md)
- **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) C10
- **Depends:** MCP-03
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T21:27:20Z`
- **Deepened:** `2026-11-27` (tech solution + subtasks)
- **P1.3 picks:** extend `toolRegistry` + `actionInvoker` for actions 6/7 · journal Soft assert via same stores as CLI

## Scope
- Register all REQ-13 §3.3 `debt.*` and §3.4 `advance.*` tool_ids (USER-MANUAL actions **6** and **7** ops).
- Same wrap path as MCP-03 (`actionInvoker` + Action ctors — not bare `router.route`).
- Journal side-effects match CLI logical journals; Postgres primary when REQ-12 Accepted (Soft adapters Present ≠ invent Accept) — AC-M10.
- Subject rules (remainder, limits, score→payout) remain REQ-01/02 + USER-MANUAL — no alternate math.

## Out of scope
- Child repay grants · invent REQ-12 Accept · confirm policy body (MCP-05; hooks already on invoker)

## Technical solution

1. Extend `host/mcp/toolRegistry.js` with every REQ §3.3–3.4 `tool_id` → action **6** or **7** + op.
2. Map tool args → isolated env: `CAPYBARA_DEBT_OP` / `CAPYBARA_ADVANCE_OP` + `CAPYBARA_DEBT_*` / `CAPYBARA_ADVANCE_*` / `CAPYBARA_WALLET` per USER-MANUAL (DebtLedgerAction / AdvanceLedgerAction already read `options.env`).
3. Invoke via MCP-03 `actionInvoker` (`new DebtLedgerAction` / `new AdvanceLedgerAction` with env + confirm hooks).
4. Journals: same logical writers/adapters CLI uses; Soft Postgres path Present (PGDUR) — Soft≠Live; do not invent REQ-12 Accept. Soft unit asserts journal side-effect parity for representative ops.
5. CatalogAlias seed already maps `debt.*` / `advance.*` prefixes Soft Present — consume MCP-02 capability map.

## Verified current state
- `DebtLedgerAction` / `AdvanceLedgerAction` Present under `packages/core/src/actions/` — `options.env ?? process.env`
- Actions manager: action 6/7 in [`actions/index.js`](../../../../packages/core/src/actions/index.js)
- CatalogAlias seed: `debt.*` / `advance.*` Present (`catalogAliasSeed.js`)
- MCP debt/advance tools: **Soft Present** (P3 · Soft≠Live)
- Journals Soft Postgres adapters Present Soft≠Live (REQ-12 / PGDUR)

## Acceptance Criteria
- [x] All listed debt/advance tool_ids representable Soft with parent allow (AC-M01 complete with MCP-03)
- [x] Journal side-effects match CLI logical journals Soft (AC-M10)
- [x] No invent alternate debt/advance math
- [x] Uses same actionInvoker isolated-env path as MCP-03

## Точки в коде
- [`../../../../packages/core/src/actions/DebtLedgerAction.js`](../../../../packages/core/src/actions/DebtLedgerAction.js)
- [`../../../../packages/core/src/actions/AdvanceLedgerAction.js`](../../../../packages/core/src/actions/AdvanceLedgerAction.js)
- USER-MANUAL actions 6/7
- PGDUR Soft adapters (consume; ≠ invent Accept)
- MCP-03/04 `actionInvoker` / `toolRegistry` Soft Present

## Dependencies
MCP-03

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Register debt.* / advance.* | Extend toolRegistry with REQ §3.3–3.4 ids — Done Soft |
| t02 | Op + params env map | `CAPYBARA_DEBT_OP` / `CAPYBARA_ADVANCE_OP` + params via isolated env — Done Soft |
| t03 | Journal Soft assert | Representative mutate+read; CLI parity Soft (AC-M10) — Done Soft |
| t04 | Soft units | Create/show/summary-class + one mutate each domain — Done Soft |

## Validation Gate
- Soft unit PASS · npm 635 · Soft≠Live

## Handoff
P3 Execute Done `2026-11-27T22:09:21Z` · tip pkg-000109 · gate PASS · OPEN=0 · Soft≠Live · **await OP P4** · ≠ invent Phase 4 Done.
