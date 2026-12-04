# Acceptance verification — task-scr-capybara-t02-append-only-writer

- **Result:** PASS
- **Date:** 2026-11-10T12:34:55Z

`appendAdvanceEvent` writes issue, settle-intent, settle-pending, settle-settled, and forgive with `schema_version` 1 and `amount_unit` `token_raw`. The test snapshot of debt and payment bytes stays equal.
