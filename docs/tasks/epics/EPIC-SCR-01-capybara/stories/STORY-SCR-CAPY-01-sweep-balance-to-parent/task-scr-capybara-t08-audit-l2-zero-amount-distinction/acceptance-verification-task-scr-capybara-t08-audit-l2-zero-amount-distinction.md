# Acceptance verification — task-scr-capybara-t08-audit-l2-zero-amount-distinction

- **Task:** t08 audit-l2-zero-amount-distinction
- **Result:** PASS
- **Date:** 2026-07-01T06:18:25Z

## Evidence

- `amountRaw === 0n` with positive balance → `reason: requested_zero_amount` + distinct message
- True zero balance path unchanged (`zero_balance`, no transfer)
- Test: `returns requested_zero_amount when explicit amount is 0 with positive balance`

## Commands

```bash
npx mocha scripts/tests/unit/capybara/sweep-to-parent.test.js --config scripts/tests/.mocharc.json --grep 'zero amount|zero balance'
```
