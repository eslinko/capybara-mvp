# Acceptance verification — task-scr-capybara-t01-entry-loader

- **Result:** PASS
- **Date:** 2026-11-22T13:02:43Z
- **Wave:** pkg-000071-20261122-capy-edge-05-host-entry-dotenv-load
- **Evidence:** `host/loadHostDotenv.js` Present · `host/start.js` require.main calls `loadHostDotenv` before `main()`
- **Check:** `cd capybara && npm test` → 460 passing
