# Acceptance verification — task-scr-capybara-t08-story-acceptance-verification

- **Task:** t08 story-acceptance-verification
- **Result:** PASS
- **Date:** 2026-07-01T20:04:01Z (`--print-utc-now`)

## Evidence

- Gate: `story-acceptance-gate-STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md` — 8/8 AC PASS
- **92** capybara unit tests PASS
- `builder_resolve_queue.py --project scripts --verify --check-dates` — ok

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --print-utc-now
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
```
