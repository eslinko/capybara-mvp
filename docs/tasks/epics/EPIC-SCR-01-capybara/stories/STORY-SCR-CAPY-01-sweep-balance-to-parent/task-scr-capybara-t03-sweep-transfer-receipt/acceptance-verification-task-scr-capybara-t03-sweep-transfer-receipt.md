# Acceptance verification — task-scr-capybara-t03-sweep-transfer-receipt

- **Task:** t03 sweep-transfer-receipt
- **Result:** PASS
- **Date:** 2026-06-30T21:02:35Z

## Evidence

- `scripts/lib/capybara/actions/SweepToParentAction.js` — `capyToken.transfer` to `config.parent.address`, `RateLimitHelpers.waitForTransactionReceipt`
- `scripts/lib/capybara/CapyToken.js:104-106` — child Wallet signer

## Commands

```bash
grep -n waitForTransactionReceipt scripts/lib/capybara/actions/SweepToParentAction.js
npx mocha scripts/tests/unit/capybara/sweep-to-parent.test.js --config scripts/tests/.mocharc.json --grep 'transfers specified'
```
