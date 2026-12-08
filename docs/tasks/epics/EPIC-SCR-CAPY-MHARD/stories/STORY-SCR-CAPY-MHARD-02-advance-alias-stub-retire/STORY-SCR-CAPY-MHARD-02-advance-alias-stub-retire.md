# STORY-SCR-CAPY-MHARD-02 — Advance CatalogAlias + stub retire

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟢 Done (P3 2026-11-28T10:35:38Z) · gate PASS · Soft≠Live · await OP P4
- **Parent REQ:** [`../../../../../requirements/15-mcp-live-hardening.md`](../../../../../requirements/15-mcp-live-hardening.md) FR-H04 · AC-H04…H05 · H4–H5
- **Architecture:** [`../../../../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md`](../../../../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md) (Q4–Q5)
- **Depends:** MCP-02/04 Present
- **Blocks:** MHARD-04 (soft)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md`
- **Package:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire`
- **Scaffolded:** `2026-11-28T10:30:48Z`
- **Closed:** 2026-11-28T10:35:38Z
- **Lock:** Soft≠Live · no invent AC · ≠ invent Live Pass / REQ-15 Done alone · ≠ invent `CAPABILITIES.ADVANCE` · confirm wire → MHARD-01 Done · money EMCP → MHARD-03 · Live evidence → MHARD-04 · child MCP grants OOS

## Scope
- Seed/map in-scope `advance.*` capability ids → coarse `family.journal`; drop blanket `isAdvanceUnmapped` for mapped ids (не invent `CAPABILITIES.ADVANCE`).
- Retire `PARENT_ONLY_MCP_TOOLS` probes (`debt.view` / `pool.view` / `family.invite_member`) from callable MCP list (arch Q5).

## Out of scope
- Confirm wire (MHARD-01) · money preflight (MHARD-03) · invent new capability enum · child MCP grants · invent Live Pass

## Verified current state (Code Facts)
- seed Present (`catalogAliasSeed.js`) — `advance.view|create|forgive|settle_ops` → `family.journal` Soft≠Live
- `isAdvanceUnmapped` narrowed Soft≠Live · leftovers unmapped Soft≠Live
- `resolveCatalogAlias` seed before advance unmapped Soft≠Live
- `PARENT_ONLY_MCP_TOOLS` empty freeze Present Soft≠Live
- harness Present: `tests/unit/mhard02-advance-alias-stub-retire.test.js` · npm **678** Soft≠Live
- `CAPABILITIES.ADVANCE` **Absent ** Soft≠Live
- Live Pass / REQ-15 Done: **Absent ** Soft≠Live · → MHARD-04

## Acceptance Criteria
- [x] AC-H04 in-scope `advance.*` not solely `unmapped_capability` for parent
- [x] AC-H05 gate stubs retired/separated from Action callable surface
- [x] Soft unit green; Soft≠Live

## Точки в коде
- `packages/core/src/roleGate/catalogAliasSeed.js`
- `packages/core/src/roleGate/catalogAlias.js`
- `host/mcp/mcpToolRegistry.js` · `host/mcp/mcpHttp.js` (stub loop)
- `host/mcp/toolRegistry.js` (advance tools Present)
- Soft units: `tests/unit/mhard02-advance-alias-stub-retire.test.js` Soft≠Live

## Technical subtasks

| ID | Path |
|----|------|
| t01 | [task-scr-capybara-t01-seed-advance-family-journal/](task-scr-capybara-t01-seed-advance-family-journal/) |
| t02 | [task-scr-capybara-t02-narrow-is-advance-unmapped/](task-scr-capybara-t02-narrow-is-advance-unmapped/) |
| t03 | [task-scr-capybara-t03-retire-parent-only-mcp-stubs/](task-scr-capybara-t03-retire-parent-only-mcp-stubs/) |
| t04 | [task-scr-capybara-t04-soft-units-alias-stubs-absent/](task-scr-capybara-t04-soft-units-alias-stubs-absent/) |

## Validation Gate
- Soft unit advance.summary alias Pass · stubs Absent from callable list
- `cd capybara && npm test` green (**678**)
- Live Pass → MHARD-04
