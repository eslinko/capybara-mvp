# Acceptance verification — task-scr-capybara-t04-ndjson-rich-payment-schema

- **Task:** t04 ndjson-rich-payment-schema
- **Result:** PASS
- **Date:** 2026-07-01T20:04:01Z

## Evidence

- `scripts/lib/capybara/daily-payments/ndjsonLogWriter.js` — rich `payment` fields: period, days, from, to, block, timestamp, launched_by, mode
- `scripts/tests/unit/capybara/daily-payments.test.js` — «gfl_reality payment log includes rich schema fields»

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
```
