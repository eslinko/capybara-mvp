# Acceptance verification — task-scr-capybara-t04-sweep-structured-logging

- **Task:** t04 sweep-structured-logging
- **Result:** PASS
- **Date:** 2026-06-30T21:02:35Z

## Evidence

- `scripts/lib/capybara/actions/SweepToParentAction.js` — `[CAPY] Sweep transfer starting` / `Sweep to parent completed` logs with amountHuman, amountRaw, balanceBefore/After, txHash

## Commands

```bash
npx mocha scripts/tests/unit/capybara/sweep-to-parent.test.js --config scripts/tests/.mocharc.json --grep 'logs human'
```
