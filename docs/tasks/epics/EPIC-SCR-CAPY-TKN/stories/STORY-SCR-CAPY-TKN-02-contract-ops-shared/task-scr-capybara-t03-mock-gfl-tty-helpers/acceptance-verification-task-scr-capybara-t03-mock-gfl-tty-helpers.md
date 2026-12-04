# Acceptance verification — task-scr-capybara-t03-mock-gfl-tty-helpers

- **Result:** PASS
- **Date:** 2026-10-13T12:19:50Z

`assertGflOrMockSimulate('mock')` returns `would: 'would-simulate'` and `send: false`. `confirmGflReality` does not prompt in mock. In `gfl_reality` without a TTY it throws `TTY_REQUIRED` via `confirmPayment`.
