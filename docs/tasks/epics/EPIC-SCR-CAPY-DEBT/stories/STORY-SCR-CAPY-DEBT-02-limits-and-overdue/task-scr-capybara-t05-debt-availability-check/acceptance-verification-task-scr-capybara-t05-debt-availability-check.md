# Acceptance verification — task-scr-capybara-t05-debt-availability-check

- **Result:** PASS
- **Date:** 2026-10-26T20:32:25Z

`debtAvailability.js` returns every refusal together. Headroom stays positive while overdue or a manual block denies the debt. One override writes a create line with `violated_rules`; the next call is checked again. Another child's journal is not read.
