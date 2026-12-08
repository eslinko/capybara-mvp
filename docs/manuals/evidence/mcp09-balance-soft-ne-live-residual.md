# MCP-09 residual — web3 balance SSOT vs Live Pass (Soft≠Live)

**Story:** STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot  
**Gap:** G-BAL-01 (docs close path)

## What this story delivers Soft≠Live

- Operator runbook [`../MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md`](../MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md)
- Explicit **non-goal**: no MCP `balance` / `pool.balance` in `FAMILY_MCP_TOOLS`
- `family.check` / scanner honesty (AC-M09-03)
- Fresh `eth_call` required before claiming «current» balance (AC-M09-04)

## What remains Outside / Absent Soft≠Live

- **Live balance Pass** — no automated MCP tool proves production balances; operator must run web3 read on live RPC **at claim time**
- **Historical dialog numbers** — e.g. intermediary chat decimals=8 demo — **≠** SSOT without fresh call
- **REQ-13 Phase 4 Done** — docs alone do not Accept

≠ invent Live balance Pass · ≠ invent MCP balance tool.