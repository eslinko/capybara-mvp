# Acceptance verification — task-scr-capybara-t03-file-lock

- **Result:** PASS
- **Date:** 2026-11-10T12:34:55Z

`withAdvanceFileLock` uses a mkdir lock beside the child NDJSON. A second append while the lock is held throws `ELOCKED` and leaves the file unchanged.
