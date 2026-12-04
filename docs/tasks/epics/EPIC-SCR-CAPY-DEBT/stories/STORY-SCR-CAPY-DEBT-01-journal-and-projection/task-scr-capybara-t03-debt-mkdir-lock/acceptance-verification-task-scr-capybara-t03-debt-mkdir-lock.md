# Acceptance verification — task-scr-capybara-t03-debt-mkdir-lock

- **Result:** PASS
- **Date:** 2026-10-26T20:08:14Z

`debtLock.js` `acquireDebtFileLock` creates `<child>.ndjson.lock` beside the child file. A second acquire throws `ELOCKED` while the directory exists. `appendDebtEvent` holds that lock across the remainder read and the append.
