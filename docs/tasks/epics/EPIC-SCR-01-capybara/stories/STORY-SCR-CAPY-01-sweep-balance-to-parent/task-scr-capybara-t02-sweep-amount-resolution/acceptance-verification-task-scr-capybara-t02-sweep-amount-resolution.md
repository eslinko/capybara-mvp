# Acceptance verification — task-scr-capybara-t02-sweep-amount-resolution

- **Task:** t02 sweep-amount-resolution
- **Result:** PASS
- **Date:** 2026-06-30T21:02:35Z

## Evidence

- `scripts/lib/capybara/actions/SweepToParentAction.js` — `_resolveAmountRaw`, zero balance, over-balance guards
- Tests: `sweep-to-parent.test.js` — partial, full sweep, zero, over-balance cases

## Commands

```bash
npx mocha scripts/tests/unit/capybara/sweep-to-parent.test.js --config scripts/tests/.mocharc.json --grep 'full balance|zero|exceeds'
```
