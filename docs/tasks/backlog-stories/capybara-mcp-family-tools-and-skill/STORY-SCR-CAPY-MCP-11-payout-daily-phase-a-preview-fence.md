# STORY-SCR-CAPY-MCP-11 — payout.daily Phase-A preview fence

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence`
- **Epic:** `EPIC-SCR-CAPY-MCP` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) confirm/tools footnote · consume [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) Phase A/B honesty Soft (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) + [`../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md`](../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-PAY-01**
- **Depends:** soft MCP-05 (confirm_token) · soft MCP-03 (`payout.daily`) · soft MCP-08 (Bearer) · soft MHARD-01 (confirm wire Soft Present)
- **Blocks:** operator family report Soft req 3 (payout table Soft≠Live preview)
- **Execution skill:** `javascript-pro` (docs-first Soft)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Organic Soft path for «таблица выплат»: Phase-A `payout.daily` **without** `confirm_token` → preview Soft per wallet Soft.
- Fence Soft: **do not** repeat call with `confirm_token` Soft (mutation) unless OP explicitly orders Soft.
- Ambiguity Soft documented: (a) reconcile preview Soft = organic close Soft; (b) rates `CAPY_DAILY_*` Soft = справочно Soft ≠ Live reconcile Soft; (c) historical payout journal Soft — MCP read SSOT **Unknown**/Absent Soft.
- Explicit non-goal Soft: invent `payout.summary` / history read tool Soft (product wave only if OP opens Soft).

## Out of scope
- Invent `payout.summary` tool · mutators with confirm without OP · tip/pkg flip · host confirm rewrite · invent Live mutate Pass / historical journal Pass · epic task-tree scaffold

## Verified current state (Code Facts)
- Tool Soft Present: `payout.daily` (action 2) — [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js).
- Confirm Soft: `actionNeedsConfirmToken` always true for action 2 — [`../../../../host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js).
- No `payout.summary` / history in `FAMILY_MCP_TOOLS` Soft — gap G-PAY-01.
- MHARD-01 Soft Done Soft — confirm Phase A/B wire + read-only carve-out Soft Present Soft.
- Soft≠Live: Soft preview Soft ≠ Live payout journal Pass Soft · Soft≠ historical SSOT Soft.

## Acceptance Criteria
- [ ] AC-M11-01: Phase-A no-confirm preview fence Present Soft (call without `confirm_token` Soft)
- [ ] AC-M11-02: Ambiguity (a)/(b)/(c) Present Soft — organic = (a); (b)/(c) Unknown/Absent Soft honesty Soft
- [ ] AC-M11-03: Explicit non-goal Soft — no invent `payout.summary` Soft; no confirm mutate Soft without OP Soft
- [ ] AC-M11-04: Soft≠Live · Soft preview ≠ invent Live Pass / historical journal Pass Soft

## Nested tech
- Extend arch-13 [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md): Phase-A preview Soft for operator report Soft; fence Soft.
- Extend arch-15 [`01-confirm-wire-and-read-only-carveout.md`](../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md): payout.daily Soft always confirm Soft; preview Soft without token Soft honesty Soft.
- REQ-13 / REQ-15 footnotes only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | Phase-A no-confirm fence Soft | `payout.daily` · `actionInvoker.js` Soft · manuals Soft |
| t02 | Ambiguity (a)/(b)/(c) Soft | Gap G-PAY-01 Soft · intermediary/bootstrap Soft name≠create until OP/P3 |
| t03 | Arch-13/02 + arch-15/01 Soft | confirm wire Soft · preview Soft |

## Validation Gate (when implemented)
- [ ] t01–t03 Done Soft · AC-M11-01…04 Soft PASS
- Soft≠Live · do **not** invent payout.summary / Live mutate Pass

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained Soft.
