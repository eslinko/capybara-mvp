# Acceptance verification — task-scr-capybara-t02-intent-before-send

- **Result:** PASS
- **Date:** 2026-11-10T17:01:29Z

`settle-intent` with `operation_id` is appended before transfer. `settle-failed` does not close the remainder. An open pending settle does not send a second transfer.
