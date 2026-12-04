# Acceptance verification — task-scr-capybara-t03-register-51-52-reject-bare-5

- **Result:** PASS
- **Date:** 2026-10-13T11:13:26Z

`getAvailableActions()` is `[0, 1, 2, 3, 4, 51, 52]`. `executeAction(5)` throws `use 51 or 52`. Stubs return `{ action: 51|52, stub: true }` and do not send a transaction.
