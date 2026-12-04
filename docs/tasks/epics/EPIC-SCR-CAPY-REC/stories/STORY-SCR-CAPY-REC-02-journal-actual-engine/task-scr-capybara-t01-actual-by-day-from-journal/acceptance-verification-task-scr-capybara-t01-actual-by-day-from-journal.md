# Acceptance verification — task-scr-capybara-t01-actual-by-day-from-journal

- **Result:** PASS
- **Date:** 2026-10-20T11:47:54Z

`actualByDayFromJournal` sums `day.actual` on `day.date` and `payment.paid_total` on `payment.date`. A date with neither row is 0. `paid_total` is not split across `payment.days`.
