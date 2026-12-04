# STORY-SCR-CAPY-MCP-10 — Intermediary debt + advance compose

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose`
- **Epic:** `EPIC-SCR-CAPY-MCP` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) debt/advance tools footnote (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-LEDGER-01**
- **Depends:** soft MCP-04 (debt + advance tools) · soft MCP-08 (Bearer unlock)
- **Blocks:** operator family report Soft req 2 (Tristan debit+credit)
- **Execution skill:** `javascript-pro` (docs-first Soft)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Operator/intermediary Soft compose: `debt.summary` + `advance.summary` with `wallet=tristan` (or named child) → one report table Soft (two sections / two `outstanding_human`).
- OP semantics Soft: advance = **кредит**; debt = **дебит**.
- Document Soft: combined MCP tool `ledger.combined` **Absent by design** Soft — do not invent.
- Read-only Soft: both tools without confirm (`READ_ONLY_DEBT_OPS` / `READ_ONLY_ADVANCE_OPS`).

## Out of scope
- Invent `ledger.combined` MCP tool · mutate debt/advance without OP · tip/pkg flip · host toolRegistry invent · invent Live journal Pass · epic task-tree scaffold

## Verified current state (Code Facts)
- Tools Soft Present: `debt.summary` · `advance.summary` — [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) `FAMILY_MCP_TOOLS` · MCP-04 Done Soft.
- Confirm Soft: read-only carve-out — [`../../../../host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js) `READ_ONLY_DEBT_OPS` / `READ_ONLY_ADVANCE_OPS`.
- USER-MANUAL Soft: separate journals action 6 / 7 Soft.
- Combined tool Soft **Absent** Soft — gap G-LEDGER-01.
- Soft≠Live: Soft compose docs ≠ invent Live ledger Pass / REQ-13 Done.

## Acceptance Criteria
- [ ] AC-M10-01: Compose procedure Present Soft — two read calls → merged debit/credit table Soft
- [ ] AC-M10-02: Tool ids + OP semantics Present Soft (advance=credit · debt=debit) Soft
- [ ] AC-M10-03: Explicit non-goal Soft — no invent `ledger.combined` Soft
- [ ] AC-M10-04: Soft≠Live · Bearer prerequisite Soft pointed to MCP-08 Soft

## Nested tech
- Extend arch-13 [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md): operator compose Soft of debt+advance summaries Soft; combined tool non-goal Soft.
- REQ-13 debt/advance footnote only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | Compose procedure Soft | Target intermediary bootstrap Soft · name≠create until OP/P3 · or MCP-TOOLS-REFERENCE Soft |
| t02 | Tool ids + OP semantics Soft | `debt.summary` · `advance.summary` · wallet Soft |
| t03 | Arch-13/02 extend Soft | [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) |

## Validation Gate (when implemented)
- [ ] t01–t03 Done Soft · AC-M10-01…04 Soft PASS
- Soft≠Live · do **not** invent combined ledger tool / Live Pass

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained Soft.
