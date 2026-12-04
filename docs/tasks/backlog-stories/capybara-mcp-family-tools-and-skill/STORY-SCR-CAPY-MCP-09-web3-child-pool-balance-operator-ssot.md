# STORY-SCR-CAPY-MCP-09 — Web3 child + pool balance operator SSOT

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot`
- **Epic:** `EPIC-SCR-CAPY-MCP` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) catalog footnote (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md) (+ tool-surface note in [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md)) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-BAL-01**
- **Depends:** soft MCP-03 (tool catalog) · soft MCP-07 honesty
- **Blocks:** operator family report Soft req 1 + 4 (balances / pool)
- **Execution skill:** `javascript-pro` (docs-first Soft)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Operator SSOT Soft: child `$CAPY` balances + pool sum via web3 `balanceOf` (`eth_call` / ethers / cast) using `CAPY_RPC_URL` + `CAPY_TOKEN_ADDRESS` + NETWORK wallets (`TRISTAN` / `BASTIAN`) + `CAPY_POOL_ADDRESS`.
- Document by-design Soft: **no** MCP `balance` / `pool.balance` tool in `FAMILY_MCP_TOOLS`.
- `family.check` = health/mode/wallets/symbol Soft — **not** `$CAPY` amount Soft.
- `NETWORK_SCANNER` = human aid Soft ≠ SSOT sum Soft.
- Fresh eth_call required Soft — do not cite stale dialog numbers as «current».

## Out of scope
- Invent MCP `balance` / `pool.balance` tools · mutate `pool.charge` as balance read · tip/pkg flip · host code · invent Live balance Pass · epic task-tree scaffold

## Verified current state (Code Facts)
- Catalog Soft: [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) → `FAMILY_MCP_TOOLS` — no `balance` / `pool.balance`.
- `family.check` Soft ≠ amount Soft — gap report + bootstrap SSOT intent Soft.
- `pool.charge` Soft = mutate action 3 Soft (`actionInvoker`) — not a balance read Soft.
- Operator manuals Soft: [`../../manuals/MCP-TOOLS-REFERENCE.md`](../../manuals/MCP-TOOLS-REFERENCE.md) · thin Skill pack Soft Present.
- Target intermediary path Soft **Absent** until OP/P3: `docs/manuals/prompts/mcp-intermediary-bootstrap.md` (named in gap Related Soft).
- Soft≠Live: web3 Soft path documented ≠ invent Live Pass on MCP balance tool.

## Acceptance Criteria
- [ ] AC-M09-01: Operator SSOT Present Soft — `balanceOf` for children + pool via NETWORK/RPC/token Soft
- [ ] AC-M09-02: Explicit non-goal Soft — no invent MCP balance / pool.balance tool Soft
- [ ] AC-M09-03: `family.check` honesty Soft ≠ `$CAPY` sum Soft; scanner ≠ SSOT Soft
- [ ] AC-M09-04: Soft≠Live · stale dialog balances ≠ «current» without fresh eth_call Soft

## Nested tech
- Extend arch-13 [`03-skill-bearer-…`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md): operator web3 balance SSOT Soft (no MCP balance tool Soft).
- Catalog honesty footnote in [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md): balances out of `FAMILY_MCP_TOOLS` by design Soft.
- REQ-13 catalog footnote only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | web3 balanceOf SSOT in bootstrap/manual Soft | Target `docs/manuals/prompts/mcp-intermediary-bootstrap.md` · name≠create until OP/P3 · or thin-skill / MCP-TOOLS-REFERENCE Soft |
| t02 | NETWORK wallets + pool Soft | env / NETWORK block Soft · `CAPY_POOL_ADDRESS` Soft |
| t03 | Arch-13 extend Soft | `03-skill-bearer-…` · `02-tools-…` Soft |
| t04 | Non-goal invent tool Soft | Gap G-BAL-01 · explicit OOS Soft |

## Validation Gate (when implemented)
- [ ] t01–t04 Done Soft · AC-M09-01…04 Soft PASS
- Soft≠Live · do **not** invent MCP balance tool / Live Pass

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained Soft.
