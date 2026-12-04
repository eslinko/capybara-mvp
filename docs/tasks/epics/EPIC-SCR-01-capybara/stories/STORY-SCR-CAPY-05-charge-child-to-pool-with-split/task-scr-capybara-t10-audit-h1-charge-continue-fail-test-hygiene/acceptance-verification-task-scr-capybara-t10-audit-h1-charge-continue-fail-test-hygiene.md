# Acceptance verification — task-scr-capybara-t10-audit-h1-charge-continue-fail-test-hygiene

- **Task:** t10 audit-h1-charge-continue-fail-test-hygiene
- **Result:** PASS
- **Date:** 2026-07-02T10:28:03Z (`--print-utc-now`)

## Evidence

- [`charge-to-pool.test.js`](../../../../../../../tests/unit/capybara/charge-to-pool.test.js) — «continues other children when one transfer fails» uses `try/catch` + `ENOENT` вместо `.to.be.rejected` (без chai-as-promised)
- **113** capybara unit tests PASS, exit 0

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'continues other'
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
