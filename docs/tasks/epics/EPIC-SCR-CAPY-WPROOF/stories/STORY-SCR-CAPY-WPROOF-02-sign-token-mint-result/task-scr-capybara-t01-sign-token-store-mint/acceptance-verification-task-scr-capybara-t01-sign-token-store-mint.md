# Acceptance verification — task-scr-capybara-t01-sign-token-store-mint

- **Result:** PASS
- **Date:** 2026-11-24T08:21:45Z
- **Wave:** pkg-000074-20261124-capy-wproof-02-sign-token-mint-result
- **Evidence:** POST /sign/mint · SignTokenStore.create · 503/401 mint auth · host/signHttp.js + signTokenStore.js
- **Check:** `cd capybara && npm test` → 474 passing
