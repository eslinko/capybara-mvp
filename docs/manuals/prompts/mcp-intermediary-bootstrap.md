# MCP intermediary bootstrap — operator family report (Soft≠Live)

Prompt for a **new chat** helping a parent operator close [`gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) without inventing MCP tools.

## Attach SSOT

- `@capybara/docs/manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md`
- `@capybara/docs/manuals/MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md`
- `@capybara/docs/manuals/MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md`
- `@capybara/docs/manuals/MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`
- `@capybara/docs/manuals/MCP-RAILWAY-HOST.md` (G-OPS-01 limits residual — after Bearer)
- `@capybara/host/mcp/toolRegistry.js` (catalog honesty — read-only)

## Organic path (no new tools)

```text
A. NETWORK block (CAPY_RPC_URL, CAPY_TOKEN_ADDRESS, wallets, CAPY_POOL_ADDRESS)
B. web3 balanceOf — children + pool (G-BAL-01) — fresh eth_call; stale dialog numbers ≠ «current»
C. DualAuth Bearer in MCP client (G-AUTH-01)
D. debt.summary + advance.summary — compose ledger view (G-LEDGER-01) — SSOT: [`../MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md`](../MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md) · two read calls · wallet=tristan · merge debit/credit sections · ≠ ledger.combined
E. payout.daily Phase-A preview without confirm_token per wallet (G-PAY-01) — SSOT: [`../MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md`](../MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md) · fence: do not repeat with confirm_token unless OP · ≠ payout.summary
F. limits residual honesty (G-OPS-01) — **after C (Bearer)** only — SSOT: [`../MCP-RAILWAY-HOST.md`](../MCP-RAILWAY-HOST.md) · debt/advance limits JSON may be Absent on Live · ≠ invent Live limits Pass
```

## Rules

1. **Do not invent** `balance`, `pool.balance`, `ledger.combined`, or `payout.summary` MCP tools.
2. `family.check` ≠ `$CAPY` amount; `NETWORK_SCANNER` ≠ SSOT sum.
3. Operator runs cast/ethers — agent does not fabricate on-chain numbers.
4. Soft≠Live · ≠ invent Live balance Pass / Phase 4 Done.