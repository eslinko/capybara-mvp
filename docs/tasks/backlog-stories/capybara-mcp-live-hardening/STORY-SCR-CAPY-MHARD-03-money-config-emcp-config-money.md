# STORY-SCR-CAPY-MHARD-03 — Money config preflight EMCP_CONFIG_MONEY

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟢 Done Soft (P3 2026-11-29T10:22:38Z) · gate PASS Soft · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) FR-H05 · AC-H06 · H7
- **Architecture:** [`../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md`](../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md) (Q6 · U1)
- **Siblings:** MHARD-01 · MHARD-02 · MHARD-04
- **Depends:** Soft MCP-01 Present
- **Blocks:** MHARD-04 (soft)
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:23:25Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present; `EMCP_CONFIG_MONEY` wire Absent
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money/`](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money/) · pkg-000120 · Closed `2026-11-29T10:22:38Z` · KEEP source Soft · Soft≠Live

## Scope
- Incomplete CAPY money/RPC config → identifiable error code **`EMCP_CONFIG_MONEY`** (U1), not sole opaque `EMCP_INVOKE` for readiness/money-class path.
- Preflight before side effects; operator-facing hint which var **class** missing — not secret values.
- After keys Present: `family.check` retains Pass class (smoke honesty).
- Money key SSOT: Soft Present `REQUIRED_KEYS` in `packages/core/src/config/build.js` L3–15.

## Out of scope
- Invent durable Bearer · change DualAuth · invent new money config surface beyond existing bootstrap required set

## Verified current state
- mcpHttp catch maps to `err.code` or `EMCP_INVOKE` — [`../../../../host/mcp/mcpHttp.js`](../../../../host/mcp/mcpHttp.js) L246
- Money required keys SSOT: [`../../../../packages/core/src/config/build.js`](../../../../packages/core/src/config/build.js) `REQUIRED_KEYS` L3–15 · `validateCapybaraEnv`
- Bootstrap path can throw bare `Error` without `.code` via `loadAndValidateConfig` — typed money code Absent

## Acceptance Criteria
- [ ] AC-H06 incomplete money config → `EMCP_CONFIG_MONEY` Soft
- [ ] With keys Present: health/check-class path not false-fail Soft
- [ ] Soft≠Live ≠ invent Live Pass

## Technical solution

1. **Preflight (Q6·U1):** before money-class side effects / around bootstrap that today throws bare Error, detect incomplete money env via Soft Present `REQUIRED_KEYS` / `validateCapybaraEnv`.
2. Throw/return **`code: 'EMCP_CONFIG_MONEY'`** + operator hint of missing var **class** (RPC / token / wallet / daily rates) — not secret values.
3. mcpHttp catch already prefers `err.code` (L246) — typed throw is enough; avoid opaque sole `EMCP_INVOKE` on money-miss.
4. Keys Present → `family.check` / health-class retains Pass Soft.

## Точки в коде
- [`../../../../host/mcp/mcpHttp.js`](../../../../host/mcp/mcpHttp.js) (catch / preflight seam)
- [`../../../../packages/core/src/config/build.js`](../../../../packages/core/src/config/build.js) `REQUIRED_KEYS` L3–15 · `validateCapybaraEnv`
- [`../../../../host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js) bootstrap / lazy config seam

## Dependencies
Soft: MCP-01. Hard: —

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Pin money required-key SSOT | Use `REQUIRED_KEYS` / `validateCapybaraEnv` from `build.js`. **Arch:** [`02-…`](../../../architecture/15-mcp-live-hardening/02-catalog-stubs-money-preflight.md) Q6 |
| t02 | Typed `EMCP_CONFIG_MONEY` throw | Preflight before Action side effects; hint class not secrets. **Arch:** U1 |
| t03 | Preserve code through mcpHttp catch | Avoid opaque sole `EMCP_INVOKE` on money-miss. **Arch:** Q6 |
| t04 | Soft unit miss vs Present | AC-H06; keys Present → check-class Pass Soft |

## Validation Gate
- Soft unit money-miss → `EMCP_CONFIG_MONEY`; keys Present → check-class Pass Soft
- `cd capybara && npm test` green Soft
- Live Pass → MHARD-04
