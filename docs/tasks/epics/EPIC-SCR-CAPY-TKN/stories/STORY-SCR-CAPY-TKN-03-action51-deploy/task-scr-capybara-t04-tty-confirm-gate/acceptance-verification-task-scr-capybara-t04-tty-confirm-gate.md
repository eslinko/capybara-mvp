# Acceptance verification — task-scr-capybara-t04-tty-confirm-gate

- **Result:** PASS
- **Date:** 2026-10-13T12:41:41Z

`action51Deploy` calls `_warnGflRealityBeforeWrite` before execute. `gfl_reality` without a TTY throws `TTY_REQUIRED` from `confirmPayment` and does not construct the factory. Mock does not prompt.
