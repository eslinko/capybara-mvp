# STORY-SCR-CAPY-MHARD-01 — Confirm Phase A/B wire + read-only carve-out

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟢 Done Soft (P3 2026-11-28T10:24:33Z) · gate PASS Soft · Soft≠Live · await OP P4
- **Parent REQ:** [`../../../../../requirements/15-mcp-live-hardening.md`](../../../../../requirements/15-mcp-live-hardening.md) FR-H01…H03 · AC-H01…H03 · H1–H3
- **Architecture:** [`../../../../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md`](../../../../../architecture/15-mcp-live-hardening/01-confirm-wire-and-read-only-carveout.md) (Q1–Q3 · U2)
- **Depends:** Soft MCP-04/05 Present Soft
- **Blocks:** MHARD-04 (soft)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md`
- **Package:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout`
- **Scaffolded:** `2026-11-28T10:19:33Z`
- **Closed:** 2026-11-28T10:24:33Z
- **Lock:** Soft≠Live · Phase A wire Soft · read-only carve-out Soft · preview U2 Soft · ≠ invent Live Pass / REQ-15 Done / Phase 4 Done Soft alone · Live → MHARD-04

## Scope
- mcpHttp / tools-router: Phase A mint fields `needs_confirm`, `confirm_token`, `preview` видны клиенту (не drop в пустой `invoke.result`).
- `actionNeedsConfirmToken`: carve-out по `debtOp`/`advanceOp` — `summary`|`show` = **no** token; mutate = yes.
- Mutating tool `inputSchema`: optional `confirm_token` / `confirmToken`; read-only schemas **omit**.
- Preview (U2): `toolId`, `action`, `previewHash`, light args (wallet/op) — **не** full `isolatedEnv` dump в client-facing preview.

## Out of scope
- Durable confirm store · invent new mint/consume algorithm (MCP-05 Soft Present) · advance CatalogAlias (MHARD-02) · money code (MHARD-03) · Live evidence (MHARD-04) · REQ-14 inject

## Verified current state (Code Facts)
- Soft `actionNeedsConfirmToken` carve-out Soft Present Soft (`actionInvoker.js`) Soft — debt/advance `summary`|`show` no token Soft Soft≠Live
- Soft mcpHttp Phase A top-level Soft Present Soft (`mcpHttp.js`) Soft Soft≠Live
- Soft mutating schemas `confirm_token` Soft Present Soft (`toolRegistry.js`) Soft · read-only omit Soft Soft≠Live
- Soft preview U2 Soft Present Soft (`buildPhaseAPreview`) Soft Soft≠Live
- Soft unit Present Soft: `tests/unit/mhard01-confirm-wire-readonly-carveout.test.js` · npm **674** Soft Soft≠Live
- Soft MCP-05 `confirmTokenStore.js` Soft Present Soft Soft≠Live (unchanged Soft)
- Live Pass / REQ-15 Done Soft: **Absent Soft** Soft≠Live · → MHARD-04 Soft


## Acceptance Criteria
- [x] AC-H01 Soft Phase A JSON exposes `needs_confirm` + `confirm_token` + preview (U2 shape) Soft
- [x] AC-H02 Soft Mutating schemas declare token; Phase B consume end-to-end Soft
- [x] AC-H03 Soft `debt.summary`/`show` (+ advance read twins) without token → `result` Present Soft
- [x] Soft unit green Soft; Soft≠Live ≠ invent REQ-15 Done Soft

## Точки в коде
- `host/mcp/mcpHttp.js`
- `host/mcp/actionInvoker.js` (`actionNeedsConfirmToken`, Phase A return, preview)
- `host/mcp/toolRegistry.js`
- Soft Present Soft: `host/mcp/confirmTokenStore.js` (unchanged Soft)

## Technical subtasks

| ID | Path |
|----|------|
| t01 | [task-scr-capybara-t01-carveout-debtop-advanceop/](task-scr-capybara-t01-carveout-debtop-advanceop/) |
| t02 | [task-scr-capybara-t02-mcphttp-phase-a-toplevel-fields/](task-scr-capybara-t02-mcphttp-phase-a-toplevel-fields/) |
| t03 | [task-scr-capybara-t03-mutating-schemas-confirm-token/](task-scr-capybara-t03-mutating-schemas-confirm-token/) |
| t04 | [task-scr-capybara-t04-preview-u2-trim/](task-scr-capybara-t04-preview-u2-trim/) |
| t05 | [task-scr-capybara-t05-soft-units-phase-ab-readonly/](task-scr-capybara-t05-soft-units-phase-ab-readonly/) |

## Validation Gate
- Soft unit Phase A fields + read-only without token + Phase B mutate Soft
- `cd capybara && npm test` green Soft
- Live Pass → MHARD-04 Soft
