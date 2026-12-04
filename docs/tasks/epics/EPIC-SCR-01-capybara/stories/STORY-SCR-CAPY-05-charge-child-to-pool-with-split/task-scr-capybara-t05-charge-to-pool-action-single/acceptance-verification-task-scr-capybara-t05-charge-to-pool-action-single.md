# Acceptance verification — task-scr-capybara-t05-charge-to-pool-action-single

- **Task:** t05 charge-to-pool-action-single
- **Result:** PASS
- **Date:** 2026-07-02T09:39:43Z

## Evidence

- `scripts/lib/capybara/actions/ChargeToPoolAction.js` — `_executeSingle`: partial shortfall, TTY confirm, `type:'charge'` journal
- `scripts/lib/capybara/daily-payments/confirmPayment.js` — optional `question` override
- `scripts/tests/unit/capybara/charge-to-pool.test.js` — `single` describe (full, partial, cancel, TTY_REQUIRED)

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/charge-to-pool.test.js' --config scripts/tests/.mocharc.json --grep 'single'
```
