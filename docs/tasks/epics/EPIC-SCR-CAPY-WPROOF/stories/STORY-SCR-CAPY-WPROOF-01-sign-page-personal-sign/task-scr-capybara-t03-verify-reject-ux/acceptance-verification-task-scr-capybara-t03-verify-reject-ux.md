# Acceptance verification — task-scr-capybara-t03-verify-reject-ux

- **Result:** PASS
- **Date:** 2026-11-24T08:13:13Z
- **Wave:** pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign
- **Evidence:** POST /auth/verify · wallet_reject client-event · no capabilities on reject
- **Check:** `cd capybara && npm test` → 466 passing
