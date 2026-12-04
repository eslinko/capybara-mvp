# Acceptance verification — task-scr-capybara-t03-idempotent-duplicate-link

- **Result:** PASS
- **Date:** 2026-11-24T14:26:41Z
- **Wave:** pkg-000079-20261124-capy-sbport-01-live-auth-port-create-link
- **Evidence:** createUser → duplicate (email_exists/422) → resolve-by-email → created:false
- **Check:** unit idempotent create/link cases
