# STORY-SCR-CAPY-MHARD-05 — Live debt/advance limits residual honesty

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty`
- **Epic:** `EPIC-SCR-CAPY-MHARD` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) residual/coexistence footnote (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md`](../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) (+ footnote [`02-catalog-stubs-money-preflight.md`](../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md)) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-OPS-01**
- **Depends:** soft MHARD-04 Soft Residual · soft MCP-08 (G-AUTH-01 first Soft) · soft MHARD-03 money config Soft Present
- **Blocks:** honest Live journal ops residual Soft after Bearer Soft
- **Execution skill:** `javascript-pro` (docs-first Soft)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Document Soft residual: Live image Soft may have debt/advance **limits** Absent Soft → Live journal ops Soft residual Soft ([`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md)).
- Order Soft: close **G-AUTH-01** / MCP-08 Bearer Soft **first Soft**; limits Soft = secondary Soft residual Soft — do not invent Pass Soft.
- Soft≠Live Soft honesty Soft for operator family report Soft path Soft after DualAuth Soft unlock Soft.

## Out of scope
- Invent Live limits Pass Soft · rewrite host money preflight Soft as this story Soft · tip/pkg flip Soft · invent MCP tools Soft · reopen MHARD-02/03 Soft (Done Soft) Soft · epic task-tree scaffold Soft · invent REQ-15 Accept Soft

## Verified current state (Code Facts)
- Manual Soft: [`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md) — debt/advance limits may be Absent in Live image Soft.
- Gap Soft: G-OPS-01 note Soft — order Soft after G-AUTH-01 Soft.
- MHARD-03 Soft Done Soft — `EMCP_CONFIG_MONEY` Soft Present Soft Soft≠Live Soft.
- MHARD-04 Soft Residual Soft — Live Pass evidence Soft≠Live Soft.
- Soft≠Live: docs Soft residual Soft ≠ invent Live limits Pass Soft / REQ-15 Done Soft.

## Acceptance Criteria
- [ ] AC-H05-01: Live limits residual note Present Soft in manuals Soft + arch-15 Soft
- [ ] AC-H05-02: Order Soft documented Soft — G-AUTH-01 / Bearer Soft first Soft; limits Soft secondary Soft
- [ ] AC-H05-03: Explicit Soft — residual Soft ≠ invent Live Pass Soft
- [ ] AC-H05-04: Soft≠Live · this story alone ≠ invent REQ-15 Accepted Soft

## Nested tech
- Extend arch-15 [`03-verify-residual-coexistence.md`](../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md): Live debt/advance limits Absent Soft residual Soft; order after DualAuth Soft.
- Footnote Soft [`02-catalog-stubs-money-preflight.md`](../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md): money Soft preflight Soft Soft≠Live Soft limits Soft honesty Soft.
- REQ-15 footnote only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | MCP-RAILWAY-HOST residual Soft | [`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md) Soft |
| t02 | Order G-AUTH first Soft | Gap G-OPS-01 Soft · MCP-08 Soft |
| t03 | Arch-15/03 Soft | [`03-verify-residual-coexistence.md`](../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) Soft |

## Validation Gate (when implemented)
- [ ] t01–t03 Done Soft · AC-H05-01…04 Soft PASS
- Soft≠Live · do **not** invent Live limits Pass / REQ-15 Done

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained Soft.
