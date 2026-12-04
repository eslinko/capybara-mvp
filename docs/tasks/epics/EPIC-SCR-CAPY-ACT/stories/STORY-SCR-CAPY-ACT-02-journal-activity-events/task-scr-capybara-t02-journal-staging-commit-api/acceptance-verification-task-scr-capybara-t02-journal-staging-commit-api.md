# Acceptance verification — task-scr-capybara-t02-journal-staging-commit-api

- **Task:** t02 journal-staging-commit-api
- **Result:** PASS
- **Date:** 2026-09-28T14:00:07Z

## Evidence

- `activityJournal.js` — `stageAndCommitActivityJournal`: in-memory stage; commit via `appendTypedLedgerEntry` after transfer (or amount=0 skip transfer)
- Unit: pair same `submission_id`; amount=0 → one `activity_validated`; staging invisible during transfer

## Commands

```bash
cd capybara && npx mocha tests/unit/journal-activity.test.js --grep 'staging'
cd capybara && npm test
# → 131 passing
```
