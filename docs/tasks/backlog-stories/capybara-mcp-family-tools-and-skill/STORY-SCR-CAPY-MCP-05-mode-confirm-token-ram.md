# STORY-SCR-CAPY-MCP-05 — CAPY_MODE + confirm_token RAM TTL

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft (P3 `2026-11-27T22:17:33Z` · pkg-000110 · gate PASS · source retained) · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) §2 Confirm · §6 · AC-M06
- **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md)
- **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) C11–C12 · **invent-risk**
- **Depends:** MCP-03 (money path present)
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T21:27:20Z`
- **Deepened:** `2026-11-27` (tech solution + subtasks)
- **P1.3 picks:** `host/mcp/confirmTokenStore.js` · TTL **300s** · two-phase for every path that would hit `confirmPayment`/TTY

## Scope
- Honor `CAPY_MODE`: default **mock** safe (no live funds via `CapyToken`); `gfl_reality` = live money path per CLI.
- Ops that would otherwise call `confirmPayment` / require TTY: **two-phase** preview → second call with **`confirm_token`** (even in mock for actions 2/3/6 — headless safety).
- Where CLI already skips confirm in mock (action 4/7 mock): MCP may skip token for those mock-only skips — still no live funds (AC-M06).
- Token store: **RAM TTL 300s** (OP lock + deepen pick); wipe on redeploy OK (Bearer-class ephemeral).

## Out of scope
- Single-shot `confirm: true` as sole policy
- Durable Redis/DB token store invent

## Technical solution

1. `host/mcp/confirmTokenStore.js` — in-memory Map:  
   `token → { toolId, previewHash, actorMembershipId, expiresAtMs }` · default TTL **300_000 ms** · consume-on-success (one-shot).
2. Wire into MCP-03 `actionInvoker` `confirmFn`:
   - **Phase A (preview):** run Action path until confirm would fire **or** dedicated preview tool; mint token; return `{ needs_confirm: true, confirm_token, preview }` **without** committing side-effects when possible; if Action API requires confirm before write, inject `confirmFn` that rejects until phase B.
   - **Phase B (execute):** client resubmits args + `confirm_token` → store validate (membership match, not expired) → `confirmFn` returns affirmative (`да`/`yes`) with `isTty: true` → Action commits.
3. Missing/expired/wrong-actor token → deny commit Soft.
4. `CAPY_MODE=mock`: `CapyToken.transfer` already mock Soft Present — no live chain; AC-M06 Soft unit.
5. `gfl_reality`: two-phase mandatory for money/settle/forgive/repay-class (REQ §6).
6. **No Redis** / durable invent.

## Verified current state
- `confirmPayment` TTY gate: [`confirmPayment.js` L48–54](../../../../packages/core/src/daily-payments/confirmPayment.js) — `TTY_REQUIRED` if `!isTty`
- Action 2/3/6: confirm even in mock (as-is)
- Action 4/7: confirm primarily in `gfl_reality` / skipped in mock (as-is)
- MCP confirm_token / ConfirmTokenStore: Soft Present (`host/mcp/confirmTokenStore.js` · actionInvoker Phase A/B)
- `CAPY_MODE` resolve: Soft Present `packages/core/src/config/build.js` (`mock` default)

## Acceptance Criteria
- [x] Mock default does not move live funds Soft (AC-M06)
- [x] Paths that would require TTY/`confirmPayment` require preview + valid `confirm_token` Soft
- [x] Reality money-class requires confirm_token Soft
- [x] Token is RAM TTL 300s; invalid/expired/missing → deny commit
- [x] No invent durable confirm store beyond RAM TTL lock

## Точки в коде
- [`../../../../packages/core/src/daily-payments/confirmPayment.js`](../../../../packages/core/src/daily-payments/confirmPayment.js)
- Soft Present: `host/mcp/confirmTokenStore.js` + `actionInvoker.js` Phase A/B
- Soft unit: `tests/unit/mcp05-mode-confirm-token-ram.test.js`

## Dependencies
MCP-03

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | `ConfirmTokenStore` RAM TTL 300s | Map + expire + one-shot consume. **Arch:** [`02-…`](../../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) · invent-risk C12 |
| t02 | Preview→token→execute | Wire confirmFn in actionInvoker; phase A/B contract |
| t03 | Mock vs reality AC-M06 | Mock no live funds; reality requires token for money-class |
| t04 | Deny units | Expired/missing/wrong-actor token deny Soft |
| t05 | No durable invent | Explicit: RAM only; no Redis/DB |

## Validation Gate
- Soft unit: mock no live · without token deny · with token allow Soft path
- Soft≠Live: unit ≠ Phase 4 Done (MCP-07)

## Handoff
P3 Execute Done `2026-11-27T22:17:33Z` · tip pkg-000110 · gate PASS · Soft≠Live · await OP P4 · source retained · ≠ invent Phase 4 Done.
