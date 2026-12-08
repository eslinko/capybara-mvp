# STORY-SCR-CAPY-MCP-09 — Web3 child + pool balance operator SSOT

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot`
- **Epic:** `EPIC-SCR-CAPY-MCP` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) catalog footnote (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md) (+ tool-surface note in [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md)) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-BAL-01**
- **Depends:** soft MCP-03 (tool catalog) · soft MCP-07 honesty
- **Blocks:** operator family report req 1 + 4 (balances / pool)
- **Execution skill:** `javascript-pro` (docs-first)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Operator SSOT: child `$CAPY` balances + pool sum via web3 `balanceOf` (`eth_call` / ethers / cast) using `CAPY_RPC_URL` + `CAPY_TOKEN_ADDRESS` + NETWORK wallets (`TRISTAN` / `BASTIAN`) + `CAPY_POOL_ADDRESS`.
- Document by-design: **no** MCP `balance` / `pool.balance` tool in `FAMILY_MCP_TOOLS`.
- `family.check` = health/mode/wallets/symbol — **not** `$CAPY` amount.
- `NETWORK_SCANNER` = human aid ≠ SSOT sum.
- Fresh eth_call required — do not cite stale dialog numbers as «current».

## Out of scope
- Invent MCP `balance` / `pool.balance` tools · mutate `pool.charge` as balance read · tip/pkg flip · host code · invent Live balance Pass · epic task-tree scaffold

## Verified current state (Code Facts)
- Catalog: [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) → `FAMILY_MCP_TOOLS` — no `balance` / `pool.balance`.
- `family.check` ≠ amount — gap report + bootstrap SSOT intent.
- `pool.charge` = mutate action 3 (`actionInvoker`) — not a balance read.
- Operator manuals: [`../../manuals/MCP-TOOLS-REFERENCE.md`](../../manuals/MCP-TOOLS-REFERENCE.md) · thin Skill pack Present.
- Target intermediary path **Absent** until OP/P3: `docs/manuals/prompts/mcp-intermediary-bootstrap.md` (named in gap Related).
- Soft≠Live: web3 path documented ≠ invent Live Pass on MCP balance tool.

## Acceptance Criteria
- [ ] AC-M09-01: Operator SSOT Present — `balanceOf` for children + pool via NETWORK/RPC/token
- [ ] AC-M09-02: Explicit non-goal — no invent MCP balance / pool.balance tool
- [ ] AC-M09-03: `family.check` honesty ≠ `$CAPY` sum; scanner ≠ SSOT
- [ ] AC-M09-04: Soft≠Live · stale dialog balances ≠ «current» without fresh eth_call

## Nested tech
- Extend arch-13 [`03-skill-bearer-…`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md): operator web3 balance SSOT (no MCP balance tool).
- Catalog honesty footnote in [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md): balances out of `FAMILY_MCP_TOOLS` by design.
- REQ-13 catalog footnote only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | web3 balanceOf SSOT in bootstrap/manual | Target `docs/manuals/prompts/mcp-intermediary-bootstrap.md` · name≠create until OP/P3 · or thin-skill / MCP-TOOLS-REFERENCE |
| t02 | NETWORK wallets + pool | env / NETWORK block · `CAPY_POOL_ADDRESS` |
| t03 | Arch-13 extend | `03-skill-bearer-…` · `02-tools-…` |
| t04 | Non-goal invent tool | Gap G-BAL-01 · explicit OOS |

## Validation Gate (when implemented)
- [ ] t01–t04 Done · AC-M09-01…04 PASS
- Soft≠Live · do **not** invent MCP balance tool / Live Pass

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained.
