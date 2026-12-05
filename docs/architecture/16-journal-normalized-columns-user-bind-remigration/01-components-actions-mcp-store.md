# 01 — Components: actions, MCP, store bind

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-04T15:22:45Z`  
**Interview locks:** Q6 · Q7 · as-is write path

## Components & trust boundaries

| Component | Role | Trust |
|-----------|------|-------|
| USER-MANUAL / CLI | Actions 2/4/6/7 · `CAPYBARA_WALLET=tristan\|bastian` | Operator env; durable store required in `gfl_reality` |
| MCP `toolRegistry` / `actionInvoker` | `wallet` arg → `CAPYBARA_WALLET` → same Actions | DualAuth separate; journal via injected store |
| `WalletRegistry` | Name → address/key for chain | Config/env addresses |
| `DailyPaymentsAction` / `ActivityPayoutAction` | Activity ledger writes | Via `ndjsonLogWriter` + optional `journalStore` |
| `DebtLedgerAction` / `AdvanceLedgerAction` | `childName()` = tristan\|bastian only | Via `debtWriter` / `advanceWriter` |
| `PostgresJournalStore` | Target: append/list **columns** + bind | Service-role Supabase |
| `memberships` | Lookup by address → `user_id` + `family_id` | Remigrate/write read; no invent rows |
| Laptop remigrate CLI | NDJSON → normalized rows | Service-role briefly; local logs |

## Write path (target)

1. MCP/CLI pass **name** selector (Q6).  
2. Action resolves wallet for chain via registry.  
3. Before/with store append: resolve **membership** by lower(address) for that name → set `user_id` + `family_id` on row.  
4. FailClosed if membership/`user_id` Absent (REQ AC-N07).  
5. Store writes columnar fields (see [`02`](./02-schema-alter-and-column-contracts.md)); legacy full-blob-only insert retired after cutover.

### As-is evidence (path)

- MCP map: [`host/mcp/toolRegistry.js`](../../../host/mcp/toolRegistry.js) `mapArgsToCapybaraEnv` · [`actionInvoker.js`](../../../host/mcp/actionInvoker.js).  
- Debt child gate: [`DebtLedgerAction.js`](../../../packages/core/src/actions/DebtLedgerAction.js) `childName()`.  
- Activity store append: [`ndjsonLogWriter.js`](../../../packages/core/src/daily-payments/ndjsonLogWriter.js) (`appendDailyPaymentsLog` / `appendTypedLedgerEntries`).  
- Debt store append: [`debtWriter.js`](../../../packages/core/src/debt/debtWriter.js) `appendDebtEvent` → `journalStore.appendDebt({ id, mode, payload })`.  
- Compose FailClosed: [`composeJournalStore.js`](../../../packages/core/src/journals/composeJournalStore.js) `requireDurableJournal` when `gfl_reality`.

## Read path (target)

- Filter/list by **`user_id`** (+ `mode`, `family_id`) in store/SQL — not solely JS `payload.child`.  
- Transition: dual-read columns with fallback to payload until AC-N08 gate.

## Integration

- Does **not** replace arch-14 inject; assumes store Present on host/CLI/MCP.  
- Restoring “actions working” in `gfl_reality` = Supabase client compose **and** column bind after schema evolve.
