# STORY-SCR-CAPY-MCP-05 — CAPY_MODE + confirm_token RAM TTL

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done (P3 `2026-11-27T22:17:33Z` · pkg-000110 · gate PASS · **P4 PASS** VAL 2026-11-27 · OPEN=0) · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md) §2 Confirm · §6 · AC-M06
- **Architecture:** [`../../../../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../../../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md)
- **Proposal:** [`../../../../../analysis/proposal-mcp-stories-2026-11-27.md`](../../../../../analysis/proposal-mcp-stories-2026-11-27.md) C11–C12 · invent-risk
- **Depends:** MCP-03 Present (money path + injectable confirmFn)
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md`
- **Package:** `pkg-000110-20261127-capy-mcp-05-mode-confirm-token-ram`
- **Scaffolded:** `2026-11-27T22:12:40Z`
- **P3 Done:** `2026-11-27T22:17:33Z`
- **Lock:** Soft≠Live · RAM TTL 300s · two-phase confirm_token · ≠ invent Redis/DB · ≠ invent Phase 4 Done

## Scope
- Honor `CAPY_MODE`: default **mock** safe (no live funds via `CapyToken`); `gfl_reality` = live money path per CLI.
- Ops that would otherwise call `confirmPayment` / require TTY: **two-phase** preview → second call with **`confirm_token`** (even in mock for actions 2/3/6 — headless safety).
- Where CLI already skips confirm in mock (action 4/7 mock): MCP may skip token for those mock-only skips — still no live funds (AC-M06).
- Token store: **RAM TTL 300s** (OP lock + deepen pick); wipe on redeploy OK (Bearer-class ephemeral).

## Out of scope
- Single-shot `confirm: true` as sole policy
- Durable Redis/DB token store invent
- Live Pass / Phase 4 Done invent

## Verified current state (Code Facts)
- Present: `host/mcp/confirmTokenStore.js` · `actionInvoker.js` Phase A/B · Soft unit mcp05
- `confirmPayment` TTY gate Present · Action 2/3/6 confirm even in mock Present
- Action 4/7 confirm primarily `gfl_reality` / skipped in mock Present
- `CAPY_MODE` resolve Present (`mock` default)

## Acceptance Criteria
- [x] Mock default does not move live funds (AC-M06)
- [x] Paths that would require TTY/`confirmPayment` require preview + valid `confirm_token`
- [x] Reality money-class requires confirm_token
- [x] Token is RAM TTL 300s; invalid/expired/missing → deny commit
- [x] No invent durable confirm store beyond RAM TTL lock

## Точки в коде
- `capybara/host/mcp/confirmTokenStore.js` · `actionInvoker.js` (`actionNeedsConfirmToken` · Phase A/B)
- Soft unit: `capybara/tests/unit/mcp05-mode-confirm-token-ram.test.js`
- [`../../../../../../packages/core/src/daily-payments/confirmPayment.js`](../../../../../../packages/core/src/daily-payments/confirmPayment.js)
- Arch: `02-tools-router-wrap-and-confirm.md` · invent-risk C11–C12

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-confirm-token-store-ram-ttl | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-preview-token-execute-wire | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-mock-vs-reality-ac-m06 | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-deny-units-token | 🟢 Done · P4 **Pass** |
| t05 | task-scr-capybara-t05-no-durable-invent | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t05 Done · AC PASS
- Soft≠Live · ≠ invent Phase 4 Done / Redis/DB
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md`](./story-acceptance-gate-STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md) **PASS** `2026-11-27T22:17:33Z`

## Handoff
P3 Execute Done `2026-11-27T22:17:33Z` · tip pkg-000110 · gate PASS · **P4 PASS** · OPEN=0 · npm 640 · Soft≠Live. VAL does not advance phases.
