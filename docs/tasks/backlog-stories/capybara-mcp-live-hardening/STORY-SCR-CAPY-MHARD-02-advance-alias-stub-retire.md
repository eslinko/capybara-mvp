# STORY-SCR-CAPY-MHARD-02 — Advance CatalogAlias + Soft stub retire

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟢 Done Soft (P3 2026-11-28T10:35:38Z) · gate PASS Soft · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) FR-H04 · AC-H04…H05 · H4–H5
- **Architecture:** [`../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md`](../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md) (Q4–Q5)
- **Siblings:** MHARD-01 · MHARD-03 · MHARD-04
- **Depends:** Soft MCP-02/04 Present
- **Blocks:** MHARD-04 (soft)
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:23:25Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present; seed/stub retire Absent
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire/`](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire/) · pkg-000119 · Closed `2026-11-28T10:35:38Z` · KEEP source Soft · Soft≠Live

## Scope
- Seed/map in-scope `advance.*` capability ids → coarse `family.journal`; drop blanket `isAdvanceUnmapped` for mapped ids (не invent `CAPABILITIES.ADVANCE`).
- Retire Soft `PARENT_ONLY_MCP_TOOLS` probes (`debt.view` / `pool.view` / `family.invite_member`) from callable MCP list (arch Q5).

## Out of scope
- Confirm wire (MHARD-01) · money preflight (MHARD-03) · invent new capability enum · child MCP grants

## Verified current state
- `isAdvanceUnmapped`: any `advance` / `advance.*` — [`../../../../packages/core/src/roleGate/catalogAliasSeed.js`](../../../../packages/core/src/roleGate/catalogAliasSeed.js) L76–80
- Used in CatalogAlias deny path — [`../../../../packages/core/src/roleGate/catalogAlias.js`](../../../../packages/core/src/roleGate/catalogAlias.js) L42
- `CAPABILITIES.FAMILY_JOURNAL` Present — [`../../../../packages/core/src/roleGate/capabilities.js`](../../../../packages/core/src/roleGate/capabilities.js) L20
- Advance tools: `capabilityId: advance.view|create|…` — [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) L235+
- Stubs: `PARENT_ONLY_MCP_TOOLS` — [`../../../../host/mcp/mcpToolRegistry.js`](../../../../host/mcp/mcpToolRegistry.js) L15–33; registered from [`../../../../host/mcp/mcpHttp.js`](../../../../host/mcp/mcpHttp.js) L157

## Acceptance Criteria
- [ ] AC-H04 in-scope `advance.*` not solely `unmapped_capability` for parent Soft
- [ ] AC-H05 Soft gate stubs retired/separated from Action callable surface Soft
- [ ] Soft unit green; Soft≠Live

## Technical solution

1. **Seed (Q4):** map in-scope MCP advance capability ids (`advance.view`, `advance.create`, forgive/settle-class matching `toolRegistry`) → coarse `CAPABILITIES.FAMILY_JOURNAL`; **do not** invent `CAPABILITIES.ADVANCE`.
2. **Narrow `isAdvanceUnmapped`:** stop blanket deny for mapped ids; fail-closed for any unmapped advance leftovers.
3. **Stub retire (Q5):** remove `PARENT_ONLY_MCP_TOOLS` from callable registration in `mcpHttp` (or empty freeze); Action family tools remain SSOT; update Soft units that asserted stub presence.

## Точки в коде
- [`../../../../packages/core/src/roleGate/catalogAliasSeed.js`](../../../../packages/core/src/roleGate/catalogAliasSeed.js)
- [`../../../../packages/core/src/roleGate/catalogAlias.js`](../../../../packages/core/src/roleGate/catalogAlias.js)
- [`../../../../host/mcp/mcpToolRegistry.js`](../../../../host/mcp/mcpToolRegistry.js) · [`../../../../host/mcp/mcpHttp.js`](../../../../host/mcp/mcpHttp.js) (stub loop)
- [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) (advance tools Present)

## Dependencies
Soft: MCP-02/04. Hard: —

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Seed advance → `family.journal` | Rows in `catalogAliasSeed.js`; reuse `FAMILY_JOURNAL`. **Arch:** [`02-…`](../../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md) Q4 |
| t02 | Narrow `isAdvanceUnmapped` | Mapped ids not solely `unmapped_capability`. **Arch:** Q4 |
| t03 | Retire `PARENT_ONLY_MCP_TOOLS` callable | Drop stub loop / empty freeze; family tools win. **Arch:** Q5 |
| t04 | Soft units alias + stubs Absent | AC-H04/H05 Soft; Soft≠Live |

## Validation Gate
- Soft unit advance.summary alias Pass · stubs Absent from callable list Soft
- `cd capybara && npm test` green Soft
- Live Pass → MHARD-04
