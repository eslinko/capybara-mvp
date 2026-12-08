# MCP debt + advance compose — operator intermediary SSOT (Soft≠Live)

Operator path for gap **G-LEDGER-01**: close family report req 2 (Tristan debit + credit) **without** inventing a combined MCP tool.

## Prerequisites

1. **Bearer** — [`MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`](./MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md) (MCP-08 · G-AUTH-01). Chat cannot grant role.
2. **Catalog fact:** `debt.summary` and `advance.summary` are **separate** read-only tools in `FAMILY_MCP_TOOLS` — there is **no** `ledger.combined`.

## OP semantics (fixed)

| Journal | MCP tool | OP meaning |
|---------|----------|------------|
| Debt (action 6) | `debt.summary` | **Дебит** |
| Advance (action 7) | `advance.summary` | **Кредит** |

## Compose procedure (two read calls)

1. Call `debt.summary` with `wallet: tristan` (or `bastian` / other named child wallet slug accepted by host).
2. Call `advance.summary` with the **same** `wallet` value.
3. **No** `confirm_token` on either call — both use `READ_ONLY_DEBT_OPS` / `READ_ONLY_ADVANCE_OPS` (`summary` · `show`) in `host/mcp/actionInvoker.js`.
4. In the intermediary chat, merge into **one** operator report:
   - **Section A — Debit:** debt summary fields, including `outstanding_human` when Present in tool JSON.
   - **Section B — Credit:** advance summary fields, including `outstanding_human` when Present.
5. Do **not** invent a third MCP tool or a single merged tool response — compose is **out-of-band** in the intermediary only.

## Money path honesty (Soft≠Live)

MCP invoke → Actions → `listDebtPayloads` / `listAdvancePayloads` → projections with nested **`amounts.amount`** (see `DebtLedgerAction` / `AdvanceLedgerAction`). Column `amount_raw` alone is **not** SSOT for compose honesty until soft **JNORM-08** + **JNORM-11** columns-primary Soft≠Live paths are operator-accepted.

Soft docs ≠ invent Live journal Pass / REQ-13 Accepted alone.

## Explicit non-goals

- Do **not** invent `ledger.combined` in `toolRegistry.js`.
- Do **not** mutate debt/advance without OP and confirm policy (MCP-05).

Soft≠Live · ≠ invent Live journal Pass.