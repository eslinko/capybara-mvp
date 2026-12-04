# Acceptance verification — task-scr-capybara-t06-capy-mode-offline-unit-tests

- **Task:** t06 capy-mode-offline-unit-tests
- **Result:** PASS
- **Date:** 2026-07-01T06:57:09Z

## Evidence

- `scripts/tests/unit/capybara/capy-mode.test.js` — new file covering AC #8 (a)–(e)
- `scripts/tests/unit/capybara/env-config.test.js` — CAPY_MODE validation tests
- 48 capybara unit tests PASS

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
