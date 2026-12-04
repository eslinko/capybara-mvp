# STORY-SCR-CAPY-MHARD-03 — Money config preflight EMCP_CONFIG_MONEY

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟢 Done Soft (P3 2026-11-29T10:22:38Z) · gate PASS Soft · Soft≠Live · await OP P4
- **Parent REQ:** [`../../../../../requirements/15-mcp-live-hardening.md`](../../../../../requirements/15-mcp-live-hardening.md) FR-H05 · AC-H06 · H7
- **Architecture:** [`../../../../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md`](../../../../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md) (Q6 · U1)
- **Depends:** Soft MCP-01 Present Soft
- **Blocks:** MHARD-04 (soft)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md`
- **Package:** `pkg-000120-20261128-capy-mhard-03-money-config-emcp-config-money`
- **Scaffolded:** `2026-11-28T10:40:29Z`
- **Closed:** 2026-11-29T10:22:38Z
- **Lock:** Soft≠Live · no invent AC · ≠ invent Live Pass / REQ-15 Done Soft alone · ≠ invent durable Bearer Soft · ≠ invent new money config surface Soft · DualAuth OOS Soft · confirm wire → MHARD-01 Soft Done Soft · advance alias → MHARD-02 Soft Done Soft · Live evidence → MHARD-04 Soft

## Scope
- Incomplete CAPY money/RPC config → identifiable error code **`EMCP_CONFIG_MONEY`** (U1), not sole opaque `EMCP_INVOKE` for readiness/money-class path.
- Preflight before side effects; operator-facing hint which var **class** missing — not secret values.
- After keys Present: `family.check` retains Pass class (smoke honesty).
- Money key SSOT: Soft Present `REQUIRED_KEYS` in `packages/core/src/config/build.js` L3–15.

## Out of scope
- Invent durable Bearer · change DualAuth · invent new money config surface beyond existing bootstrap required set · invent Live Pass Soft

## Verified current state (Code Facts)
- Soft typed Soft `EMCP_CONFIG_MONEY` Soft Present Soft (`build.js` Soft `loadAndValidateConfig`) Soft Soft≠Live Soft
- Soft `MONEY_KEY_CLASS_BY_KEY` Soft / Soft `listMissingMoneyConfigGaps` Soft Present Soft Soft≠Live Soft
- Soft mcpHttp Soft catch Soft prefers Soft `err.code` Soft Soft≠Live Soft
- Soft harness Soft Present Soft: Soft `tests/unit/mhard03-money-config-emcp-config-money.test.js` Soft · Soft npm Soft **683** Soft Soft≠Live Soft
- Live Pass / REQ-15 Done Soft: **Absent Soft** Soft≠Live · → MHARD-04 Soft

## Acceptance Criteria
- [x] AC-H06 incomplete money config → `EMCP_CONFIG_MONEY` Soft
- [x] With keys Present: health/check-class path not false-fail Soft
- [x] Soft≠Live ≠ invent Live Pass Soft

## Точки в коде
- `packages/core/src/config/build.js` Soft Soft≠Live Soft
- `host/mcp/actionInvoker.js` Soft Soft≠Live Soft
- `host/mcp/mcpHttp.js` Soft Soft≠Live Soft
- Soft units Soft: Soft `tests/unit/mhard03-money-config-emcp-config-money.test.js` Soft Soft≠Live Soft

## Technical subtasks

| ID | Path |
|----|------|
| t01 | [task-scr-capybara-t01-pin-money-required-keys-ssot/](task-scr-capybara-t01-pin-money-required-keys-ssot/) |
| t02 | [task-scr-capybara-t02-typed-emcp-config-money-throw/](task-scr-capybara-t02-typed-emcp-config-money-throw/) |
| t03 | [task-scr-capybara-t03-preserve-code-through-mcphttp-catch/](task-scr-capybara-t03-preserve-code-through-mcphttp-catch/) |
| t04 | [task-scr-capybara-t04-soft-units-miss-vs-present/](task-scr-capybara-t04-soft-units-miss-vs-present/) |

## Validation Gate
- Soft unit money-miss → `EMCP_CONFIG_MONEY`; keys Present → check-class Pass Soft
- `cd capybara && npm test` green Soft (**683**) Soft
- Live Pass → MHARD-04 Soft
