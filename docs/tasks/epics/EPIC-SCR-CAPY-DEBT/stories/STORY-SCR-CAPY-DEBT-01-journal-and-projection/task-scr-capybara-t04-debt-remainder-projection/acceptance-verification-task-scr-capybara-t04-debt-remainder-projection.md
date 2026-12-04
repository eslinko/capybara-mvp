# Acceptance verification — task-scr-capybara-t04-debt-remainder-projection

- **Result:** PASS
- **Date:** 2026-10-26T20:08:14Z

`debtProjection.js` `projectDebtRemainder` applies REQ §3 with bigint: create 100 + fine 10 − forgive 25 = 85. `repay-intent` and `repay-pending` leave 85. Decimal `1.5` is rejected.
