# Acceptance verification — task-scr-capybara-t04-sweep-mock-receipt-shortcut

- **Task:** t04 sweep-mock-receipt-shortcut
- **Result:** PASS
- **Date:** 2026-07-01T06:57:09Z

## Evidence

- `scripts/lib/capybara/actions/SweepToParentAction.js` — mock branch skips `waitForTransactionReceipt`, `balanceAfter = balanceBefore`, `[MOCK]` logs
- `scripts/tests/unit/capybara/capy-mode.test.js` — `mock sweep completes without waitForTransactionReceipt hang`

## Commands

```bash
grep -n 'MOCK\|isMockMode' scripts/lib/capybara/actions/SweepToParentAction.js
```
