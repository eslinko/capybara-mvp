# Acceptance verification — task-scr-capybara-t06-charge-to-pool-action-all-batch

- **Task:** t06 charge-to-pool-action-all-batch
- **Result:** PASS
- **Date:** 2026-07-02T09:39:43Z

## Evidence

- `scripts/lib/capybara/actions/ChargeToPoolAction.js` — `_executeAll`: preflight, per-child TTY question, `batch_id`, continue-on-fail loop
- `scripts/tests/unit/capybara/charge-to-pool.test.js` — `all` describe (equal, percent, preflight block, one-tx-fail)

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'all'
```
