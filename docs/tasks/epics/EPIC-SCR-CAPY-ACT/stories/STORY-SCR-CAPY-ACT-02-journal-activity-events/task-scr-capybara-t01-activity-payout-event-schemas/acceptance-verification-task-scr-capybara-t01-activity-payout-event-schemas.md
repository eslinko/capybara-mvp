# Acceptance verification — task-scr-capybara-t01-activity-payout-event-schemas

- **Task:** t01 activity-payout-event-schemas
- **Result:** PASS
- **Date:** 2026-09-28T14:00:07Z

## Evidence

- `capybara/packages/core/src/daily-payments/activityJournal.js` — `buildActivityValidatedEntry`, `buildPayoutEntry`, types `activity_validated` / `payout`
- Unit: `tests/unit/journal-activity.test.js` describe `schemas (t01)` — Scope fields + serialize via `appendTypedLedgerEntry`

## Commands

```bash
cd capybara && npx mocha tests/unit/journal-activity.test.js --grep 'schemas'
cd capybara && npm test
# → 131 passing
```
