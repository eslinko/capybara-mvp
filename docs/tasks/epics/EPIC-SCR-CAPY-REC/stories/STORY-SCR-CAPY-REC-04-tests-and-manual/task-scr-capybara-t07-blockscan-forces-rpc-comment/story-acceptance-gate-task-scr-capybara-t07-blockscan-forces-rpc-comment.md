# Story acceptance gate — task-scr-capybara-t07-blockscan-forces-rpc-comment

- **Task:** GAP-CAPYREC04-L1 blockscan forces RPC
- **Wave:** `run_mode=capyrec04_p7_followup`
- **Result:** PASS
- **Date:** 2026-10-20T12:17:02Z

`.env.example` L50 again says a key does not turn `blockscan` into the indexer. The same clause in USER-MANUAL and ARCHITECTURE matches Q2=A. Engine files were not edited. P7 not started.

## AC checklist

| AC | Status |
|----|--------|
| L50 says blockscan forces a full RPC scan even when a key is set | PASS |
| USER-MANUAL L68 and L269 no longer say a key on blockscan asks the indexer first | PASS |
| ARCHITECTURE L170 drops only that same clause | PASS |
| Engine files and the open epic goal stay unchanged | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
