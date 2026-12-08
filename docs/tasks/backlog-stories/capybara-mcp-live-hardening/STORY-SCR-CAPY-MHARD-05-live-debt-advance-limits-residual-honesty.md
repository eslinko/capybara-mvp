# STORY-SCR-CAPY-MHARD-05 — Live debt/advance limits residual honesty

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty`
- **Epic:** `EPIC-SCR-CAPY-MHARD` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) residual/coexistence footnote (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md`](../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) (+ footnote [`02-catalog-stubs-money-preflight.md`](../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md)) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-OPS-01**
- **Depends:** soft MHARD-04 Residual · soft MCP-08 (G-AUTH-01 first) · soft MHARD-03 money config Present · soft MCP-10 (compose / journal blob path Soft≠Live) · soft JNORM-11 (columns-primary list Soft≠Live)
- **Blocks:** honest Live journal ops residual after Bearer
- **Execution skill:** `javascript-pro` (docs-first)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Document residual: Live image may have debt/advance **limits** Absent → Live journal ops residual ([`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md)).
- Order: close **G-AUTH-01** / MCP-08 Bearer **first **; limits = secondary residual — do not invent Pass.
- Soft≠Live honesty for operator family report path after DualAuth unlock.

## Out of scope
- Invent Live limits Pass · rewrite host money preflight as this story · tip/pkg flip · invent MCP tools · reopen MHARD-02/03 (Done) · epic task-tree scaffold · invent REQ-15 Accept

## Verified current state (Code Facts)
- Manual: [`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md) — debt/advance limits may be Absent in Live image.
- Gap: G-OPS-01 note — order after G-AUTH-01.
- MHARD-03 Done — `EMCP_CONFIG_MONEY` Present Soft≠Live.
- MHARD-04 Residual — Live Pass evidence Soft≠Live.
- **Journal numbers path:** Live debt/advance figures via MCP inherit MCP-10 / Actions → `list*Payloads` → blob/`amounts.amount` Soft≠Live; column `amount_raw` not SSOT until soft JNORM-11 Soft≠Live.
- Soft≠Live: docs residual ≠ invent Live limits Pass / REQ-15 Done.

## Acceptance Criteria
- [ ] AC-H05-01: Live limits residual note Present in manuals + arch-15
- [ ] AC-H05-02: Order documented — G-AUTH-01 / Bearer first; limits secondary
- [ ] AC-H05-03: Explicit — residual ≠ invent Live Pass
- [ ] AC-H05-04: Soft≠Live · this story alone ≠ invent REQ-15 Accepted

## Nested tech
- Extend arch-15 [`03-verify-residual-coexistence.md`](../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md): Live debt/advance limits Absent residual; order after DualAuth.
- Footnote [`02-catalog-stubs-money-preflight.md`](../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md): money preflight Soft≠Live limits honesty.
- REQ-15 footnote only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | MCP-RAILWAY-HOST residual | [`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md) |
| t02 | Order G-AUTH first | Gap G-OPS-01 · MCP-08 |
| t03 | Arch-15/03 | [`03-verify-residual-coexistence.md`](../../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) |

## Validation Gate (when implemented)
- [ ] t01–t03 Done · AC-H05-01…04 PASS
- Soft≠Live · do **not** invent Live limits Pass / REQ-15 Done

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained.
