# Acceptance verification — task-scr-capybara-t03-debt-limits-fail-closed

- **Result:** PASS
- **Date:** 2026-10-26T20:32:25Z

A file without `max_outstanding` throws `EDEBT_LIMITS`. `{ disabled: false }` without an amount throws. Amount `0` denies a new debt. No numeric default was added.
