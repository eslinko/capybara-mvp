# Acceptance verification — task-scr-capybara-t04-action3-dispatch-and-env

- **Task:** t04 action3-dispatch-and-env
- **Result:** PASS
- **Date:** 2026-07-02T09:39:43Z

## Evidence

- `scripts/lib/capybara/actions/index.js` — `[3, action3ChargeToPool()]`, env `CAPYBARA_WALLET`/`AMOUNT`/`SPLIT`
- `scripts/capybara.env.example` — action 3 CLI env documented
- `scripts/tests/unit/capybara/router.test.js` — `getAvailableActions` includes `3`

## Commands

```bash
grep -n 'action3\|\[3,' scripts/lib/capybara/actions/index.js scripts/capybara.env.example
npx mocha 'scripts/tests/unit/capybara/router.test.js' --config scripts/tests/.mocharc.json --grep 'getAvailableActions'
```
