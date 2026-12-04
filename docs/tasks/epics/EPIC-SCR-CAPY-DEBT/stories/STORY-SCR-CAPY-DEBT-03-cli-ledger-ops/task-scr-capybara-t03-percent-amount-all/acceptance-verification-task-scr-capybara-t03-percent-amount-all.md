# Acceptance verification — task-scr-capybara-t03-percent-amount-all

- **Result:** PASS
- **Date:** 2026-10-26T20:49:26Z

`resolveDebtPortion` rejects 0, a negative amount, an amount above the remainder, percent 101, amount+percent together, and a floor of zero. `floor(90 × 50 / 100)` is 45.
