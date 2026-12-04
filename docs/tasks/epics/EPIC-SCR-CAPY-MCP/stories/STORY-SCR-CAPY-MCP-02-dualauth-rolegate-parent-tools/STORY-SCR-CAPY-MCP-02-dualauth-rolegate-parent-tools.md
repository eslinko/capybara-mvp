# STORY-SCR-CAPY-MCP-02 — DualAuth → RoleGate on tools; parent-only

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done (P3 2026-11-27T21:53:33Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md) §4 · AC-M02 M03 M05 M08
- **Architecture:** [`../../../../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md`](../../../../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md)
- **Proposal:** [`../../../../../analysis/proposal-mcp-stories-2026-11-27.md`](../../../../../analysis/proposal-mcp-stories-2026-11-27.md) C4–C7
- **Depends:** MCP-01 Soft Present
- **Blocks:** MCP-03, MCP-06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md`
- **Package:** `pkg-000107-20261127-capy-mcp-02-dualauth-rolegate-parent-tools`
- **Scaffolded:** `2026-11-27T21:49:19Z`
- **Closed:** `2026-11-27T21:53:33Z`
- **Lock:** Soft≠Live · DualAuth → parent → CatalogAlias→RoleGate · void clientClaimedRole · ≠ invent Live Pass / REQ-08 Accept / Phase 4 Done

## Scope
- Every privileged/mutating MCP tool call: **DualAuthGate → CatalogAlias → RoleGate** before action.
- Unauthenticated call → **deny** (AC-M02).
- In-scope tools require **parent** membership (AC-M03); role from membership SoT, not Skill text.
- Child tool grants **Absent** this REQ (AC-M05).
- Chat / client-claimed role cannot bypass ACL (AC-M08).

## Out of scope
- Fine AC-C02 child matrix Done · invent REQ-08 Accepted
- Tool body / Action invoke (MCP-03/04)
- Child MCP later wave

## Verified current state (Code Facts post-P3)
- MCP-01 Soft Present — `host/mcp/mcpHttp.js`
- MCP-02 Soft Present — `host/mcp/mcpToolGate.js` · `mcpToolRegistry.js` parent-only Soft stubs
- DualAuth / probe / catalogAliasSeed Soft Present
- Live ACL Residual · ≠ invent REQ-08 Accept

## Acceptance Criteria
- [x] Unauth tool invocation denied (AC-M02) Soft unit
- [x] Gate order DualAuth → CatalogAlias → RoleGate; parent required (AC-M03) Soft
- [x] No child tool grants registered (AC-M05)
- [x] Negative: client/chat privilege claim does not grant (AC-M08)
- [x] Live Pass not invented — residual honesty → MCP-07

## Точки в коде
- [`../../../../../../host/mcp/mcpToolGate.js`](../../../../../../host/mcp/mcpToolGate.js)
- [`../../../../../../host/mcp/mcpToolRegistry.js`](../../../../../../host/mcp/mcpToolRegistry.js)
- [`../../../../../../host/mcp/mcpHttp.js`](../../../../../../host/mcp/mcpHttp.js)
- Soft unit: `capybara/tests/unit/mcp02-dualauth-rolegate-parent-tools.test.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-bearer-dualauth-tool-entry | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-parent-assert-catalog-rolegate | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-ignore-client-claimed-role | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-child-empty-deny-units | 🟢 Done · P4 **Pass** |
| t05 | task-scr-capybara-t05-error-map-401-403-503 | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t05 Done · Soft AC PASS
- Soft≠Live · Live Pass / REQ-08 ≠ invent (MCP-07) · ≠ Phase 4 Done
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md`](./story-acceptance-gate-STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md) **PASS** · Date 2026-11-27T21:53:33Z · npm 624

## Handoff
P3 Execute Done `2026-11-27T21:53:33Z` · tip pkg-000107 · gate PASS · **P4 PASS** · OPEN=0 · npm 624 · Soft≠Live. VAL does not advance phases.
