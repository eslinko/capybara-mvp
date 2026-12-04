# Acceptance verification — task-scr-capybara-t10-missing-hash-closes

- **Result:** PASS
- **Date:** 2026-10-26T21:17:47Z

A throw before `tx.hash` appends `repay-failed` and no `repay-pending`. The next repay of 10 is not blocked. `debt-repay.test.js` GAP-M1 passes. Reconcile of a hashless row also appends `repay-failed` and does not transfer.
