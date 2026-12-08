# 02 — Tools catalog bind, router wrap, confirm policy

**UTC:** `2026-11-27T21:21:16Z`  
**Package:** [`00-overview.md`](./00-overview.md)  
**Inputs:** REQ-13 §3 catalog · §2 Confirm · §5 Prefer core/CLI wrap · §6 Mode · interview DP3–DP4

## Execution seam (decided)

**Wrap `@capybara/core` / `CapybaraRouter` (and shared actions)** — same path CLI uses via `router.route(action)` — **not** spawn `CAPYBARA_ACTION=…` subprocess, **not** invent parallel Express money CRUD (interview **DP3-A**).

| As-is | Role |
|-------|------|
| [`../../../cli/capybara.js`](../../../cli/capybara.js) | CLI entry; requires `CAPYBARA_ACTION`; calls router |
| [`../../../packages/core/src/CapybaraRouter.js`](../../../packages/core/src/CapybaraRouter.js) | `route(action)` SSOT dispatch |

MCP tool handlers adapt MCP args → the same action/op env semantics as USER-MANUAL (exact JSON Schema = stories; name ≠ invent fields here beyond REQ `tool_id` list).

## Catalog bind (product → tech)

Logical `tool_id` set = REQ-13 §3.1–§3.4 (actions **0, 1, 2, 3, 4, 6, 7** ops). Parent allow · child **no grants** this REQ.

**Explicit non-tools (AC-M04):** actions **51/52**, browser mint, root shim — not registered as family MCP tools; Soft RoleGate deny-always Present for mint/deploy class.

**Balances out of catalog (MCP-09 · G-BAL-01):** child/pool `$CAPY` **amounts** are **not** `FAMILY_MCP_TOOLS` entries — no `balance` / `pool.balance` tool_id. `family.check` (action 0) = health/mode/wallets/symbol only. Operator SSOT = web3 `ERC20.balanceOf` via `CAPY_RPC_URL` + `CAPY_TOKEN_ADDRESS` + NETWORK addresses — [`../../manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md`](../../manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md). Soft≠Live · ≠ invent Live balance Pass.

**Ledger compose out of catalog (MCP-10 · G-LEDGER-01):** Tristan debit+credit view is **not** a single MCP tool — no `ledger.combined` tool_id. Operator compose = two read calls: `debt.summary` + `advance.summary` (same `wallet`; advance=credit · debt=debit) → intermediary merges two sections / `outstanding_human` fields. Read-only: `READ_ONLY_DEBT_OPS` / `READ_ONLY_ADVANCE_OPS` in `actionInvoker.js`. Runbook: [`../../manuals/MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md`](../../manuals/MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md). REQ-13 debt/advance footnote only — **not** a second REQ. Soft≠Live · ≠ invent Live journal Pass.

**Payout preview out of catalog (MCP-11 · G-PAY-01):** «Таблица выплат» has **no** `payout.summary` / history read tool. `payout.daily` (action 2) always enters confirm policy — operator preview = Phase-A call **without** `confirm_token` → `preview` + `confirm_token` mint only; **fence:** do not Phase-B mutate unless OP orders. Ambiguity (a) reconcile preview vs (b) `CAPY_DAILY_*` reference vs (c) historical journal MCP read Absent — see runbook. [`../../manuals/MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md`](../../manuals/MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md). REQ-13/15 footnote only. Soft≠Live · ≠ invent Live mutate Pass.

## Confirm policy (decided)

| Mode | Behavior |
|------|----------|
| `CAPY_MODE=mock` (default) | No live funds; confirm token **not** required for mock-safe paths (AC-M06) |
| `gfl_reality` money / settle / forgive / repay-class | **Two-phase:** preview (no side-effect commit) → second call with **`confirm_token`** (interview **DP4-A**) |

Rationale: agent UX needs an explicit second step analogous to TTY confirm; single-shot `confirm: true` is easier for a model to forge accidentally.

**Unknown (U2):** token storage (RAM TTL vs other), TTL, and exact preview payload shape — implement / stories; do not invent schema in this arch doc beyond the two-phase + token rule locked in REQ §2.

## Journals / subject rules

Same logical activity / advance / debt ledgers as CLI; Postgres primary when REQ-12 Accepted (Soft adapters Present ≠ invent Accept). MCP must not invent alternate remainder/limit math (REQ-01/02 + USER-MANUAL).

## Not in this sibling

NEW STORY keys · task lists · code · child tool matrix.
