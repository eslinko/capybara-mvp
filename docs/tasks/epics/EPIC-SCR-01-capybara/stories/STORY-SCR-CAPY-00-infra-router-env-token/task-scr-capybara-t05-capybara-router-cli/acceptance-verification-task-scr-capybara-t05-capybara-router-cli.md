# Acceptance verification — task-scr-capybara-t05-capybara-router-cli

- **Task:** t05 capybara-router-cli
- **Result:** PASS
- **Date:** 2026-06-30T20:05:10Z

## Evidence

- `scripts/lib/capybara/CapybaraRouter.js` — initialize DI chain, route(action)
- `scripts/lib/capybara/actions/index.js` — stub action 0 + unknown action error with list
- `scripts/capybara.js` — CLI `CAPYBARA_ACTION`
- Reuses `scripts/lib/utils/Logger.js` singleton

## Commands

```bash
test -f scripts/capybara.js
test -f scripts/lib/capybara/CapybaraRouter.js
npx mocha scripts/tests/unit/capybara/router.test.js --config scripts/tests/.mocharc.json
```
