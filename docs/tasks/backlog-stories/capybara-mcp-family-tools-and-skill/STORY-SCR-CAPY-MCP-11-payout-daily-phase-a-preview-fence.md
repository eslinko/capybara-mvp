# STORY-SCR-CAPY-MCP-11 — payout.daily Phase-A preview fence

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence`
- **Epic:** `EPIC-SCR-CAPY-MCP` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) confirm/tools footnote · consume [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) Phase A/B honesty (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) + [`../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md`](../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-PAY-01**
- **Depends:** soft MCP-05 (confirm_token) · soft MCP-03 (`payout.daily`) · soft MCP-08 (Bearer) · soft MHARD-01 (confirm wire Present) · soft JCUT-06 (activity list pagination completeness Soft≠Live)
- **Blocks:** operator family report req 3 (payout table Soft≠Live preview)
- **Execution skill:** `javascript-pro` (docs-first)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Organic path for «таблица выплат»: Phase-A `payout.daily` **without** `confirm_token` → preview per wallet.
- Fence: **do not** repeat call with `confirm_token` (mutation) unless OP explicitly orders.
- Ambiguity documented: (a) reconcile preview = organic close; (b) rates `CAPY_DAILY_*` = справочно ≠ Live reconcile; (c) historical payout journal — MCP read SSOT **Unknown**/Absent.
- Explicit non-goal: invent `payout.summary` / history read tool (product wave only if OP opens).

## Out of scope
- Invent `payout.summary` tool · mutators with confirm without OP · tip/pkg flip · host confirm rewrite · invent Live mutate Pass / historical journal Pass · epic task-tree scaffold

## Verified current state (Code Facts)
- Tool Present: `payout.daily` (action 2) — [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js).
- Confirm: `actionNeedsConfirmToken` always true for action 2 — [`../../../../host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js).
- **Activity journal path:** period / last-day via [`ndjsonLogReader.js`](../../../../packages/core/src/daily-payments/ndjsonLogReader.js) `readLastLogDate` → `listActivityPayloads({mode,child})` (blob-shaped events; `type===day'`). Completeness depends on soft **JCUT-06** pagination Soft≠Live; **≠** JNORM column remap (orthogonal Soft≠Live).
- Ambiguity (c) historical payout journal MCP read SSOT Unknown/Absent — still tied to activity journal blob/`type`, not `amount_raw`.
- No `payout.summary` / history in `FAMILY_MCP_TOOLS` — gap G-PAY-01.
- MHARD-01 Done — confirm Phase A/B wire + read-only carve-out Present.
- Soft≠Live: preview ≠ Live payout journal Pass · Soft≠ historical SSOT.

## Acceptance Criteria
- [ ] AC-M11-01: Phase-A no-confirm preview fence Present (call without `confirm_token`)
- [ ] AC-M11-02: Ambiguity (a)/(b)/(c) Present — organic = (a); (b)/(c) Unknown/Absent honesty
- [ ] AC-M11-03: Explicit non-goal — no invent `payout.summary`; no confirm mutate without OP
- [ ] AC-M11-04: Soft≠Live · preview ≠ invent Live Pass / historical journal Pass
- [ ] AC-M11-05: Soft≠Live honesty — period completeness soft JCUT-06; activity list blob/`type` path documented Soft≠Live

## Nested tech
- Extend arch-13 [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md): Phase-A preview for operator report; fence.
- Extend arch-15 [`01-confirm-wire-and-read-only-carveout.md`](../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md): payout.daily always confirm; preview without token honesty.
- REQ-13 / REQ-15 footnotes only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | Phase-A no-confirm fence | `payout.daily` · `actionInvoker.js` · manuals |
| t02 | Ambiguity (a)/(b)/(c) | Gap G-PAY-01 · intermediary/bootstrap name≠create until OP/P3 |
| t03 | Arch-13/02 + arch-15/01 | confirm wire · preview |

## Validation Gate (when implemented)
- [ ] t01–t03 Done · AC-M11-01…04 PASS
- Soft≠Live · do **not** invent payout.summary / Live mutate Pass

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained.
