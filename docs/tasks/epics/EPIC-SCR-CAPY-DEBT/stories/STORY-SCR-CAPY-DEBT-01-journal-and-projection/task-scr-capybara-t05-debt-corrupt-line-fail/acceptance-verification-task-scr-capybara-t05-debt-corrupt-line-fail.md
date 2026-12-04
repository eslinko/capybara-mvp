# Acceptance verification — task-scr-capybara-t05-debt-corrupt-line-fail

- **Result:** PASS
- **Date:** 2026-10-26T20:08:14Z

`readDebtEvents` throws `EDEBT_CORRUPT` on line 2 (`{not-json`) and does not return a remainder. `ndjsonLogReader.js` was not edited.
