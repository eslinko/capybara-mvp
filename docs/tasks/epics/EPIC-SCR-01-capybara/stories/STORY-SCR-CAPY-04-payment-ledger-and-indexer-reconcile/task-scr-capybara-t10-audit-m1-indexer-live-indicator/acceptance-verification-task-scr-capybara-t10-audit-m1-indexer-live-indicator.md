# Acceptance verification — task-scr-capybara-t10-audit-m1-indexer-live-indicator

- **Task:** t10 audit-m1-indexer-live-indicator
- **Gap:** GAP-CAPY04-M1
- **Result:** PASS
- **Date:** 2026-07-01T20:47:17Z

## Evidence

- `scripts/lib/capybara/daily-payments/reconcileEngine.js` — `fallbackReason` (`no_api_key` | `indexer_error`); distinct warn when key present but indexer fails
- `scripts/lib/capybara/actions/DailyPaymentsAction.js` — `formatReconcileSourceLine(source, fallbackReason)`; `reconcileFallbackReason` wired
- `scripts/tests/unit/capybara/polygonscan-indexer.test.js` — M1 tests for distinct fallback + presentation lines
- 97 capybara unit tests PASS (live)

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/polygonscan-indexer.test.js' --config scripts/tests/.mocharc.json --grep 'M1|fallback'
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
```
