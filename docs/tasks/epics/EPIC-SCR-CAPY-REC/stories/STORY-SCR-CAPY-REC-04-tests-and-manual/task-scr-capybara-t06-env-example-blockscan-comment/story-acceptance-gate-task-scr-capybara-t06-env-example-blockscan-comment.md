# Story acceptance gate — task-scr-capybara-t06-env-example-blockscan-comment

- **Task:** GAP-CAPYREC04-L1 blockscan comment
- **Wave:** `run_mode=capyrec04_audit_followup`
- **Result:** PASS
- **Date:** 2026-10-20T12:12:43Z

`.env.example` L50 now says a missing key scans RPC and a present key asks the indexer first. Engine, manual, architecture, and the open epic goal were not edited. P7 not started.

## AC checklist

| AC | Status |
|----|--------|
| L50 no longer says a key forces a full RPC scan | PASS |
| L50 says: no key → RPC scan; key → indexer first | PASS |
| Engine, manual, architecture, and epic checkboxes stay unchanged | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
