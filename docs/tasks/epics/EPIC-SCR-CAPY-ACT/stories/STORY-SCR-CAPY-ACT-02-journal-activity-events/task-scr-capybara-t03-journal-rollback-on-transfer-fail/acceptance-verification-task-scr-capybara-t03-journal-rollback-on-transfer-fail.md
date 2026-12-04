# Acceptance verification — task-scr-capybara-t03-journal-rollback-on-transfer-fail

- **Task:** t03 journal-rollback-on-transfer-fail
- **Result:** PASS
- **Date:** 2026-09-28T14:00:07Z

## Evidence

- `stageAndCommitActivityJournal` catch on `transferFn` → `{ committed: 0, rolledBack: true, entries: [] }` — no `appendTypedLedgerEntry`
- Unit: baseline charge line preserved; no `submission_id` from failed attempt

## Commands

```bash
cd capybara && npx mocha tests/unit/journal-activity.test.js --grep 'rollback'
cd capybara && npm test
# → 131 passing
```
