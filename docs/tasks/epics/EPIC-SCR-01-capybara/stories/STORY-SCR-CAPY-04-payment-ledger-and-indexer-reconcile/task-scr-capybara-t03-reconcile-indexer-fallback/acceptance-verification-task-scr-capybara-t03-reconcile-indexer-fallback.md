# Acceptance verification — task-scr-capybara-t03-reconcile-indexer-fallback

- **Task:** t03 reconcile-indexer-fallback
- **Result:** PASS
- **Date:** 2026-07-01T20:04:01Z

## Evidence

- `scripts/lib/capybara/daily-payments/reconcileEngine.js` — `fetchTransferEvents`, indexer primary, `queryTransfers` fallback, `reconcileSource`
- Removed debug instrumentation from prior incident fix
- `scripts/tests/unit/capybara/polygonscan-indexer.test.js` — indexer vs blockscan parity

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/polygonscan-indexer.test.js' 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
```
