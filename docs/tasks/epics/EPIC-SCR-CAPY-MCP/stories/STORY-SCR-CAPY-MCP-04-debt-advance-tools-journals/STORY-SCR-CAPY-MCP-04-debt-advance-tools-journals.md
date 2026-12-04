# STORY-SCR-CAPY-MCP-04 — Debt + advance tools + journal side-effects

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft (P3 `2026-11-27T22:09:21Z` · pkg-000109 · gate PASS · **P4 PASS** VAL 2026-11-27 · OPEN=0) · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md) §3.3–3.4 · §6 · AC-M01 (rest) · AC-M10
- **Architecture:** [`../../../../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../../../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md)
- **Proposal:** [`../../../../../analysis/proposal-mcp-stories-2026-11-27.md`](../../../../../analysis/proposal-mcp-stories-2026-11-27.md) C10
- **Depends:** MCP-03 Soft Present
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md`
- **Package:** `pkg-000109-20261127-capy-mcp-04-debt-advance-tools-journals`
- **Scaffolded:** `2026-11-27T22:02:33Z`
- **P3 Done:** `2026-11-27T22:09:21Z`
- **Lock:** Soft≠Live · actionInvoker isolated env · debt/advance REQ §3.3–3.4 · ≠ invent REQ-12 Accept / Phase 4 Done

## Scope
- Register all REQ-13 §3.3 `debt.*` and §3.4 `advance.*` tool_ids (USER-MANUAL actions **6** and **7** ops).
- Same wrap path as MCP-03 (`actionInvoker` + Action ctors — not bare `router.route`).
- Journal side-effects match CLI logical journals; Postgres primary when REQ-12 Accepted (Soft adapters Present ≠ invent Accept) — AC-M10.
- Subject rules (remainder, limits, score→payout) remain REQ-01/02 + USER-MANUAL — no alternate math.

## Out of scope
- Child repay grants · invent REQ-12 Accept · confirm policy body (MCP-05; hooks already on invoker)

## Verified current state (Code Facts)
- MCP-03 Soft Present — `toolRegistry.js` · `actionInvoker.js` (0–4)
- MCP-04 Soft Present — debt/advance registry + Action 6/7 isolated env · Soft unit mcp04
- Journals Soft Postgres adapters Present Soft≠Live (PGDUR) · ≠ invent REQ-12 Accept

## Acceptance Criteria
- [x] All listed debt/advance tool_ids representable Soft with parent allow (AC-M01 complete with MCP-03)
- [x] Journal side-effects match CLI logical journals Soft (AC-M10)
- [x] No invent alternate debt/advance math
- [x] Uses same actionInvoker isolated-env path as MCP-03

## Точки в коде
- `capybara/host/mcp/toolRegistry.js` · `actionInvoker.js` · `mcpHttp.js`
- [`../../../../../../packages/core/src/actions/DebtLedgerAction.js`](../../../../../../packages/core/src/actions/DebtLedgerAction.js)
- [`../../../../../../packages/core/src/actions/AdvanceLedgerAction.js`](../../../../../../packages/core/src/actions/AdvanceLedgerAction.js)
- Soft unit: `capybara/tests/unit/mcp04-debt-advance-tools-journals.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-register-debt-advance-tools | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-op-params-env-map | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-journal-soft-assert | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-soft-units-debt-advance | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t04 Done · Soft AC PASS
- Soft≠Live · ≠ invent Phase 4 Done / REQ-12 Accept
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md`](./story-acceptance-gate-STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md) **PASS** `2026-11-27T22:09:21Z`

## Handoff
P3 Execute Done `2026-11-27T22:09:21Z` · tip pkg-000109 · gate PASS · **P4 PASS** · OPEN=0 · npm 635 · Soft≠Live. VAL does not advance phases.
