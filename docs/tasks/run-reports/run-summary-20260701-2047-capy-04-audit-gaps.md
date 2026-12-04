# Run summary — CAPY-04 audit gap follow-up (t09–t11)

- **Mode:** P6 Execute (`run_mode=capy04_audit_followup`)
- **Package:** `pkg-000006-20260701-capy-04-ledger.yaml` (unchanged)
- **Story:** `STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile`
- **Date:** 2026-07-01T20:47:39Z
- **Decision Ref:** [`audit-STORY-SCR-CAPY-04-2026-07-01.md`](../analysis/audit-STORY-SCR-CAPY-04-2026-07-01.md)

## Tasks closed (t09–t11)

| Task | Gap | Summary |
|------|-----|---------|
| t09 | H1, L2 | Etherscan V2 client (`api.etherscan.io/v2/api?chainid=137`); block-window pagination |
| t10 | M1 | `fallbackReason` + distinct log/presentation when key present but indexer fails |
| t11 | L1, L3 | Single-branch client construction; mock period from prod log documented |

## Verification

```
ok 8 paths (pkg-000006 unchanged)
97 capybara unit tests PASS
```

## Operator note

Add optional `POLYGONSCAN_API_KEY=…` to `scripts/capybara.env` for fast action 2 reconcile via Etherscan V2. Without key, fallback block-scan applies (slow but correct). Live smoke with real key recommended before prod run.
