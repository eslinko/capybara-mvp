# Acceptance verification — task-scr-capybara-t08-audit-h1-receipt-status

- **Result:** PASS
- **Date:** 2026-11-10T16:37:48Z

A gfl issue whose receipt status is 0 throws `advance receipt was not successful` and leaves the journal file absent. The mock issue of 400 still writes `mock:adv-400` and does not call transfer.
