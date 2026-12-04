# Acceptance verification — task-scr-capybara-t05-corrupt-line-fail

- **Result:** PASS
- **Date:** 2026-11-10T12:34:55Z

`readAdvanceEvents` throws `EADVANCE_CORRUPT` on line 2 of a file whose second line is not JSON. The line is not skipped.
