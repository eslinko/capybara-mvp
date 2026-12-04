# Acceptance verification — task-scr-capybara-t02-polygonscan-indexer-client

- **Task:** t02 polygonscan-indexer-client
- **Result:** PASS
- **Date:** 2026-07-01T20:04:01Z

## Evidence

- `scripts/lib/capybara/indexer/PolygonscanClient.js` — tokentx query, parent→child filter, pagination, normalize for `aggregateTransfersByDay`
- `scripts/tests/unit/capybara/polygonscan-indexer.test.js` — client unit tests

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/polygonscan-indexer.test.js' --config scripts/tests/.mocharc.json
```
