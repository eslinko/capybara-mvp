# Acceptance verification — task-scr-capybara-t07-audit-m1-open-settle-before-payout

- **Result:** PASS
- **Date:** 2026-11-10T17:37:10Z

An open `settle-pending` makes `preflightEmbedded` throw `advance settle is already open` before confirm and before the activity journal. The payout transfer is not called. The journal keeps one `settle-pending` and no `settle-settled`.
