# Acceptance verification — task-scr-capybara-t06-offline-unit-tests

- **Task:** t06 offline-unit-tests
- **Result:** PASS
- **Date:** 2026-06-30T20:05:10Z

## Evidence

- `scripts/tests/unit/capybara/env-config.test.js`
- `scripts/tests/unit/capybara/provider.test.js`
- `scripts/tests/unit/capybara/wallet-registry.test.js`
- `scripts/tests/unit/capybara/capy-token.test.js`
- `scripts/tests/unit/capybara/router.test.js`
- `scripts/tests/fixtures/capybara/test.env`

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
# Result: 19 passing
```
