# STORY-SCR-CAPY-MHARD-02 — Advance CatalogAlias + Soft stub retire

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟢 Done Soft (P3 2026-11-28T10:35:38Z) · gate PASS Soft · Soft≠Live · await OP P4
- **Parent REQ:** [`../../../../../requirements/15-mcp-live-hardening.md`](../../../../../requirements/15-mcp-live-hardening.md) FR-H04 · AC-H04…H05 · H4–H5
- **Architecture:** [`../../../../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md`](../../../../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md) (Q4–Q5)
- **Depends:** Soft MCP-02/04 Present Soft
- **Blocks:** MHARD-04 (soft)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md`
- **Package:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire`
- **Scaffolded:** `2026-11-28T10:30:48Z`
- **Closed:** 2026-11-28T10:35:38Z
- **Lock:** Soft≠Live · no invent AC · ≠ invent Live Pass / REQ-15 Done Soft alone · ≠ invent `CAPABILITIES.ADVANCE` Soft · confirm wire → MHARD-01 Soft Done Soft · money EMCP → MHARD-03 Soft · Live evidence → MHARD-04 Soft · child MCP grants OOS Soft

## Scope
- Seed/map in-scope `advance.*` capability ids → coarse `family.journal`; drop blanket `isAdvanceUnmapped` for mapped ids (не invent `CAPABILITIES.ADVANCE`).
- Retire Soft `PARENT_ONLY_MCP_TOOLS` probes (`debt.view` / `pool.view` / `family.invite_member`) from callable MCP list (arch Q5).

## Out of scope
- Confirm wire (MHARD-01) · money preflight (MHARD-03) · invent new capability enum · child MCP grants · invent Live Pass Soft

## Verified current state (Code Facts)
- Soft seed Soft Present Soft (`catalogAliasSeed.js`) Soft — Soft `advance.view|create|forgive|settle_ops` Soft → Soft `family.journal` Soft Soft≠Live
- Soft `isAdvanceUnmapped` Soft narrowed Soft Soft≠Live Soft · Soft leftovers Soft unmapped Soft Soft≠Live
- Soft `resolveCatalogAlias` Soft seed Soft before Soft advance Soft unmapped Soft Soft≠Live
- Soft `PARENT_ONLY_MCP_TOOLS` Soft empty Soft freeze Soft Present Soft Soft≠Live Soft
- Soft harness Soft Present Soft: Soft `tests/unit/mhard02-advance-alias-stub-retire.test.js` Soft · Soft npm Soft **678** Soft Soft≠Live
- Soft `CAPABILITIES.ADVANCE` Soft **Absent Soft** Soft≠Live Soft
- Live Pass / REQ-15 Done Soft: **Absent Soft** Soft≠Live · → MHARD-04 Soft

## Acceptance Criteria
- [x] AC-H04 in-scope `advance.*` not solely `unmapped_capability` for parent Soft
- [x] AC-H05 Soft gate stubs retired/separated from Action callable surface Soft
- [x] Soft unit green; Soft≠Live

## Точки в коде
- `packages/core/src/roleGate/catalogAliasSeed.js`
- `packages/core/src/roleGate/catalogAlias.js`
- `host/mcp/mcpToolRegistry.js` · `host/mcp/mcpHttp.js` (stub loop)
- `host/mcp/toolRegistry.js` (advance tools Present)
- Soft units Soft: Soft `tests/unit/mhard02-advance-alias-stub-retire.test.js` Soft Soft≠Live Soft

## Technical subtasks

| ID | Path |
|----|------|
| t01 | [task-scr-capybara-t01-seed-advance-family-journal/](task-scr-capybara-t01-seed-advance-family-journal/) |
| t02 | [task-scr-capybara-t02-narrow-is-advance-unmapped/](task-scr-capybara-t02-narrow-is-advance-unmapped/) |
| t03 | [task-scr-capybara-t03-retire-parent-only-mcp-stubs/](task-scr-capybara-t03-retire-parent-only-mcp-stubs/) |
| t04 | [task-scr-capybara-t04-soft-units-alias-stubs-absent/](task-scr-capybara-t04-soft-units-alias-stubs-absent/) |

## Validation Gate
- Soft unit advance.summary alias Pass · stubs Absent from callable list Soft
- `cd capybara && npm test` green Soft (**678**) Soft
- Live Pass → MHARD-04 Soft
