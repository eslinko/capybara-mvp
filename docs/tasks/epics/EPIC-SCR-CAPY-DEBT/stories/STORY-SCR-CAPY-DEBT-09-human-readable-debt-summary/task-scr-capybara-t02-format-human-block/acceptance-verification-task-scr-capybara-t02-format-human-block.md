# Acceptance verification — task-scr-capybara-t02-format-human-block

- **Result:** PASS
- **Date:** 2026-11-09T13:52:34Z

`packages/core/src/debt/debtStatusHuman.js` prints `read-only · confirmed: false`, the header line, and columns `debt_id | comment | original | settled | remainder`. Amount cells are the existing `formatRawAmount` strings. Flags print only when overdue, pending, sanctions, or unresolvedClosures are non-empty.
