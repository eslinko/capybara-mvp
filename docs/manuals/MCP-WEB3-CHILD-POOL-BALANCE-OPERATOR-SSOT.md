# MCP operator SSOT — child + pool `$CAPY` balances (web3 `balanceOf`)

**Story:** MCP-09 · Gap **G-BAL-01** · Soft≠Live · **≠ invent Live balance Pass** · **≠ invent** MCP `balance` / `pool.balance` tools.

## By design — no MCP balance tool

`FAMILY_MCP_TOOLS` in [`../../host/mcp/toolRegistry.js`](../../host/mcp/toolRegistry.js) registers actions **0–4, 6, 7** debt/advance reads/writes — **no** `balance` or `pool.balance` tool_id. Asking MCP for «current child balance» via a dedicated tool is **out of scope** (AC-M09-02). Use web3 SSOT below.

| Surface | What it gives | Balance `$CAPY`? |
|---------|---------------|------------------|
| `family.check` (action 0) | health / mode / wallets / symbol | **No** — not token amount (AC-M09-03) |
| `pool.charge` (action 3) | **mutate** charge into pool | **No** — not a balance read |
| `NETWORK_SCANNER` (env UX) | human chain explorer aid | **No SSOT** for summed balances |
| web3 `ERC20.balanceOf` | on-chain token units | **Yes** — operator SSOT (AC-M09-01) |

## NETWORK + env anchors (read from host `.env`)

Resolve addresses from NETWORK labels (same as USER-MANUAL §3):

| Env | Role |
|-----|------|
| `CAPY_RPC_URL` | JSON-RPC for `eth_call` |
| `CAPY_CHAIN_ID` | chain id (must match RPC) |
| `CAPY_TOKEN_ADDRESS` | `$CAPY` ERC-20 contract |
| `TRISTAN_ADDRESS` | child wallet Tristan |
| `BASTIAN_ADDRESS` | child wallet Bastian |
| `CAPY_POOL_ADDRESS` | family pool contract (pool aggregate balance) |

**Keys:** never paste `TRISTAN_PRIVATE_KEY` / `BASTIAN_PRIVATE_KEY` / `PARENT_*` into chat or Skill (see [`mcp-thin-skill/KEYS-NEVER-CHECKLIST.md`](./mcp-thin-skill/KEYS-NEVER-CHECKLIST.md)). Balance reads are **read-only** `eth_call` — no signing required for SSOT.

SSOT env table also in [`USER-MANUAL.md`](./USER-MANUAL.md) (§3 NETWORK block).

## Operator procedure — fresh `balanceOf` (AC-M09-01 · AC-M09-04)

1. Load env on operator machine (or Railway shell with vars Present) — do **not** trust stale chat numbers from a prior dialog without re-query.
2. Call `balanceOf(account)` on `CAPY_TOKEN_ADDRESS` for:
   - `TRISTAN_ADDRESS`
   - `BASTIAN_ADDRESS`
   - `CAPY_POOL_ADDRESS` (pool **token** balance held by pool contract — req 4 in gap report)
3. Decode with token **decimals** (project uses 8 on testnet — confirm on-chain for your deployment).

### cast (Foundry) example Soft≠Live

```bash
export CAPY_RPC_URL="https://YOUR_EVM_RPC_HOST"
export CAPY_TOKEN_ADDRESS="0x…"
cast call "$CAPY_TOKEN_ADDRESS" "balanceOf(address)(uint256)" "$TRISTAN_ADDRESS" --rpc-url "$CAPY_RPC_URL"
cast call "$CAPY_TOKEN_ADDRESS" "balanceOf(address)(uint256)" "$BASTIAN_ADDRESS" --rpc-url "$CAPY_RPC_URL"
cast call "$CAPY_TOKEN_ADDRESS" "balanceOf(address)(uint256)" "$CAPY_POOL_ADDRESS" --rpc-url "$CAPY_RPC_URL"
```

### ethers / eth_call

Equivalent `eth_call` to `0x70a08231` + padded address — use your preferred client. Soft≠Live: documented path ≠ Live Pass on production unless operator runs fresh call **now**.

## Intermediary compose (organic path §4)

When assembling operator family report **req 1 + 4**, step **B** is web3 balances; step **C** is DualAuth Bearer ([`MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`](./MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md)). Bootstrap prompt: [`prompts/mcp-intermediary-bootstrap.md`](./prompts/mcp-intermediary-bootstrap.md).

## Related

- Gap: [`../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-BAL-01**
- Residual: [`evidence/mcp09-balance-soft-ne-live-residual.md`](./evidence/mcp09-balance-soft-ne-live-residual.md)