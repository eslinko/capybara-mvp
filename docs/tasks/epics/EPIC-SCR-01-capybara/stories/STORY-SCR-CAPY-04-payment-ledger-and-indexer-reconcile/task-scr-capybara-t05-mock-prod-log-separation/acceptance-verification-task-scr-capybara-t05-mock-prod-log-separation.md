# Acceptance verification — task-scr-capybara-t05-mock-prod-log-separation

- **Task:** t05 mock-prod-log-separation
- **Result:** PASS
- **Date:** 2026-07-01T20:04:01Z

## Evidence

- `scripts/lib/capybara/daily-payments/ndjsonLogReader.js` — `getMockLogDir`, `resolveLogDirForMode`, prod-only `readLastLogDate`
- `scripts/lib/capybara/daily-payments/ndjsonLogWriter.js` — `mode` routes mock → `logs/capybara/mock/`
- Tests: mock payment not in prod file; mock zero-owed does not update prod `readLastLogDate`

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
```
