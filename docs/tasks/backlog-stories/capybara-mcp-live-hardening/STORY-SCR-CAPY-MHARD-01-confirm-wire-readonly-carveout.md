# STORY-SCR-CAPY-MHARD-01 — Confirm Phase A/B wire + read-only carve-out

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟢 Done Soft (P3 2026-11-28T10:24:33Z) · pkg-000118 · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) FR-H01…H03 · AC-H01…H03 · H1–H3
- **Architecture:** [`../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md`](../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md) (Q1–Q3 · U2)
- **Siblings:** MHARD-02…04
- **Depends:** Soft MCP-04/05 Present
- **Blocks:** MHARD-04 (soft)
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:23:25Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present; wire Absent

## Scope
- mcpHttp / tools-router: Phase A mint fields `needs_confirm`, `confirm_token`, `preview` видны клиенту (не drop в пустой `invoke.result`).
- `actionNeedsConfirmToken`: carve-out по `debtOp`/`advanceOp` — `summary`|`show` = **no** token; mutate = yes.
- Mutating tool `inputSchema`: optional `confirm_token` / `confirmToken`; read-only schemas **omit**.
- Preview (U2): `toolId`, `action`, `previewHash`, light args (wallet/op) — **не** full `isolatedEnv` dump в client-facing preview.

## Out of scope
- Durable confirm store · invent new mint/consume algorithm (MCP-05 Soft Present) · advance CatalogAlias (MHARD-02) · money code (MHARD-03) · Live evidence (MHARD-04) · REQ-14 inject

## Verified current state
- `actionNeedsConfirmToken`: all action `6` → true — [`../../../../host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js) L101–105
- Phase A return has `needs_confirm`/`confirm_token`/`preview` — same file L358–375
- mcpHttp serializes only `invoke.{toolId,action,isolatedEnv,result}` — [`../../../../host/mcp/mcpHttp.js`](../../../../host/mcp/mcpHttp.js) L228–233 (confirm fields dropped)
- `resolveConfirmTokenArg` reads `confirm_token`/`confirmToken` — `actionInvoker.js` L128–136
- `debt.summary`/`show` have `debtOp` — [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) L138–151; schemas: no `confirm_token` field (GATE_ARGS only)
- Preview currently includes `isolatedEnv` — `actionInvoker.js` L366–373 (U2 target: trim)

## Acceptance Criteria
- [x] AC-H01 Soft Phase A JSON exposes `needs_confirm` + `confirm_token` + preview (U2 shape)
- [x] AC-H02 Soft Mutating schemas declare token; Phase B consume end-to-end Soft
- [x] AC-H03 Soft `debt.summary`/`show` (+ advance read twins) without token → `result` Present Soft
- [x] Soft unit green Soft; Soft≠Live ≠ invent REQ-15 Done

## Technical solution

1. **Carve-out (Q1):** change `actionNeedsConfirmToken` to use tool metadata (`debtOp`/`advanceOp`): `summary`|`show` → no token; debt/advance mutators → yes; keep money actions 2/3/4 Soft Present MCP-05 policy.
2. **Phase A wire (Q2):** when `invoked.needs_confirm`, mcpHttp serializes top-level `needs_confirm`, `confirm_token`, `preview` (fix drop at L228–233).
3. **Schemas (Q3):** optional `confirm_token`/`confirmToken` on mutating schemas only; read-only omit.
4. **Preview (U2):** trim to `{ toolId, action, previewHash, argsLite }` — no full `isolatedEnv`/secrets.
5. Confirm store / mint-consume: **unchanged** Soft Present MCP-05 (`confirmTokenStore.js`).

## Точки в коде
- [`../../../../host/mcp/mcpHttp.js`](../../../../host/mcp/mcpHttp.js) (~208–237)
- [`../../../../host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js) (`actionNeedsConfirmToken`, Phase A return, preview)
- [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) (mutating vs read-only schemas)
- Soft Present: [`../../../../host/mcp/confirmTokenStore.js`](../../../../host/mcp/confirmTokenStore.js) (unchanged durable policy)

## Dependencies
Soft: MCP-04/05. Hard: —

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Carve-out by `debtOp`/`advanceOp` | Narrow `actionNeedsConfirmToken`; read-only no token. **Arch:** [`01-…`](../../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md) Q1 |
| t02 | mcpHttp Phase A top-level fields | Fix serialize drop → expose `needs_confirm`/`confirm_token`/`preview`. **Arch:** Q2 |
| t03 | Mutating schemas `confirm_token` | Optional field on mutators only; read-only omit. **Arch:** Q3 |
| t04 | Preview U2 trim | Drop full `isolatedEnv` dump; lite args. **Arch:** U2 |
| t05 | Soft units Phase A/B + read-only | AC-H01…H03 Soft; Soft≠Live ≠ invent Live Done |

## Validation Gate
- Soft unit Phase A fields + read-only without token + Phase B mutate Soft
- `cd capybara && npm test` green Soft
- Live Pass → MHARD-04
