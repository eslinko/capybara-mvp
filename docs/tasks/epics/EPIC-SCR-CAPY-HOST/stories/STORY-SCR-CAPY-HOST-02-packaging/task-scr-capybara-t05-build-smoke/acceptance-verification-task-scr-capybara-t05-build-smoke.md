# Acceptance verification — task-scr-capybara-t05-build-smoke

- **Result:** PASS
- **Date:** 2026-11-21T13:02:56Z
- **Wave:** pkg-000065-20261121-capy-host-02-packaging
- **Evidence:** `docker build -t capybara-host:host02 .` · `docker run --rm -d -e PORT=18080 -p 18080:18080` · `curl http://127.0.0.1:18080/health` → 200 `{"ok":true}` · start path = HOST-01 `npm start` / `host/start.js`
- **Suite:** `cd capybara && npm test` → **431 passing** (2026-11-21T13:02:56Z)
- **Residual:** Live Railway remote health = HOST-03 OOS
