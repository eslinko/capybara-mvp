# Acceptance verification — task-scr-capybara-t04-availability-override

- **Result:** PASS
- **Date:** 2026-11-10T13:58:13Z

`checkNewAdvance` denies `adv-2` when one advance is already open and `max_open` is 1. The same call with `override.reason` returns `allowed: true`, `overrideApplied: true`, and `violations` containing `max_open`.
