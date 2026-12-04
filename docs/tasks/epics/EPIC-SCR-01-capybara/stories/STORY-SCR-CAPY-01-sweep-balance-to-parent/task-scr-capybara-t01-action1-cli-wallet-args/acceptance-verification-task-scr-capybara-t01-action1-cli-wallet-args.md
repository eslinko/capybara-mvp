# Acceptance verification — task-scr-capybara-t01-action1-cli-wallet-args

- **Task:** t01 action1-cli-wallet-args
- **Result:** PASS
- **Date:** 2026-06-30T21:02:35Z

## Evidence

- `scripts/capybara.js` — validates `CAPYBARA_WALLET` required for action 1
- `scripts/lib/capybara/actions/index.js` — action 1 registered in `actionMap`
- `scripts/capybara.env.example` — documents CLI env vars

## Commands

```bash
CAPYBARA_ACTION=1 node scripts/capybara.js 2>&1; echo exit=$?
grep -n "action1SweepToParent\|, 1," scripts/lib/capybara/actions/index.js
```
