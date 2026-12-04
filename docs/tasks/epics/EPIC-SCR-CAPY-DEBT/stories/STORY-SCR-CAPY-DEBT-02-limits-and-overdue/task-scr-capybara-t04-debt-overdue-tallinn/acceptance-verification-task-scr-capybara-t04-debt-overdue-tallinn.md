# Acceptance verification — task-scr-capybara-t04-debt-overdue-tallinn

- **Result:** PASS
- **Date:** 2026-10-26T20:32:25Z

`debtOverdue.js` uses `Europe/Tallinn`. The due day is not overdue; the next local day is. No due, or remainder 0, is not overdue. Moving or clearing the due date recomputes overdue and keeps the reason history. `dateUtils.js` was not edited.
