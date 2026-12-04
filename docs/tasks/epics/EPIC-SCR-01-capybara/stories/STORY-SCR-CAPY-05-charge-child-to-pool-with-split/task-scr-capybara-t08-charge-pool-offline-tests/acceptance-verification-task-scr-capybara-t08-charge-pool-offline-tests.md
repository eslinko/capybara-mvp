# Acceptance verification — task-scr-capybara-t08-charge-pool-offline-tests

- **Task:** t08 charge-pool-offline-tests
- **Result:** PASS
- **Date:** 2026-07-02T09:39:43Z

## Evidence

- `scripts/tests/unit/capybara/charge-to-pool.test.js` — consolidated offline suite (15 tests)
- Full capybara suite: **113** tests PASS (no network, no `capybara.env`)

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
