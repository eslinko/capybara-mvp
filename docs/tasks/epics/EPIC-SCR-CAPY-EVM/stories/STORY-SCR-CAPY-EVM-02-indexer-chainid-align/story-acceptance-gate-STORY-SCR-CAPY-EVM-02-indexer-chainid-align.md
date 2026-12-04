# Story acceptance gate — STORY-SCR-CAPY-EVM-02-indexer-chainid-align

- **Story:** Indexer chainId aligns with CAPY_CHAIN_ID
- **Package:** `pkg-000024-20261014-capy-evm-02-indexer-chainid-align.yaml`
- **Result:** PASS
- **Date:** 2026-10-14T12:44:29Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Interview Q2=A, Q3=A зафиксированы | PASS | Interview locked 2026-10-14 |
| Indexer chainId === `CAPY_CHAIN_ID` без отдельного override | PASS | `resolveIndexerChainId` ignores `POLYGONSCAN_CHAIN_ID`; `DailyPaymentsAction` passes `config.chainId` |
| Hardcoded 137 не побеждает при multi-EVM `.env` | PASS | `CAPY_CHAIN_ID=6281971` + `POLYGONSCAN_CHAIN_ID=137` → `polygonscanChainId` 6281971 |
| Unit tests non-137 | PASS | query URL `chainid=6281971`; fixture 31337 on config |
| На неподдерживаемом Etherscan chain → ошибка indexer → fallback blockscan (поведение EVM-03), не silent wrong-network data | PASS | existing `indexer_error` → blockscan kept; wrong chainid 137 is not sent |
| `cd capybara && npm test` | PASS | 187 passing |

Client default 137 remains only when `chainId` is omitted (unit isolation). No env rename. No new Blockscout driver. WARN text unchanged.

## Commands (live verification 2026-10-14T12:44:29Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 187 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
