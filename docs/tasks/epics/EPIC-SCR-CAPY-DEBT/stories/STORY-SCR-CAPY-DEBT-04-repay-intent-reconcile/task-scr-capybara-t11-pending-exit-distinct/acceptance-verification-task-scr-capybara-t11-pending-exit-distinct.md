# Acceptance verification — task-scr-capybara-t11-pending-exit-distinct

- **Result:** PASS
- **Date:** 2026-10-26T21:18:39Z

A timeout after a hash throws `EDEBT_PENDING`. `exitCodeForDebtError` returns 3. Confirmed failure stays 1. Cancel stays 2. `cli/capybara.js` uses that function for action 6. `debt-repay.test.js` GAP-L1 passes. `--verify --check-dates` ok before this close.
