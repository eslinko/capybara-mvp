# Story acceptance gate — STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction

- **Story:** Reconcile source abstraction + neutral WARN
- **Package:** `pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction.yaml`
- **Result:** PASS
- **Date:** 2026-10-14T13:25:36Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Interview Q2/Q4/Q5 = A зафиксированы | PASS | Interview locked 2026-10-14 |
| WARN на DogeOS не требует именно «Polygonscan» | PASS | no-key line is `Indexer API key не задан — сверка через полный скан RPC (медленно)` |
| Fallback blockscan при no key / indexer error | PASS | `fetchTransferEvents` tests: `no_api_key` and `indexer_error` → `blockscan` |
| `POLYGONSCAN_API_KEY` всё ещё работает (alias) | PASS | alias-only env sets `scannerApiKey`; `SCANNER_API_KEY` wins when both are set |
| Unit: resolve aliases + formatReconcileSourceLine; старые строковые asserts обновлены | PASS | source `'indexer'`; old Polygonscan asserts replaced |
| `cd capybara && npm test` | PASS | 188 passing |
| action 2 без key на DogeOS → нейтральный WARN (полный прогон — EVM-06) | PASS | text only; live DogeOS run stays EVM-06 |

`PolygonscanClient` was not renamed (t06 optional). No `SCANNER_DRIVER`. No Blockscout adapter.

## Commands (live verification 2026-10-14T13:25:36Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 188 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
