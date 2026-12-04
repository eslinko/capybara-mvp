# Acceptance verification — task-scr-capybara-t05-action1-offline-unit-tests

- **Task:** t05 action1-offline-unit-tests
- **Result:** PASS
- **Date:** 2026-06-30T21:02:35Z

## Evidence

- `scripts/tests/unit/capybara/sweep-to-parent.test.js` — 6 tests (partial, full, zero, over-balance, unknown wallet, manager route)
- `scripts/tests/unit/capybara/router.test.js` — action 1 in available actions list

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/sweep-to-parent.test.js' 'scripts/tests/unit/capybara/router.test.js' --config scripts/tests/.mocharc.json
```
