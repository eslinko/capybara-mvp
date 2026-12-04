# Acceptance verification — task-scr-capybara-t07-indexer-ledger-offline-tests

- **Task:** t07 indexer-ledger-offline-tests
- **Result:** PASS
- **Date:** 2026-07-01T20:04:01Z

## Evidence

- `scripts/tests/unit/capybara/polygonscan-indexer.test.js` (new)
- `scripts/tests/unit/capybara/daily-payments.test.js` (extended mock/prod + rich schema)
- Full suite: **92** capybara unit tests PASS

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
