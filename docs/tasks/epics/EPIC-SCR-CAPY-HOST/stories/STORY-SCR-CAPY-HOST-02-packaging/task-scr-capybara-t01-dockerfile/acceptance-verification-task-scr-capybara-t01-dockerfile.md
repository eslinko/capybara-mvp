# Acceptance verification — task-scr-capybara-t01-dockerfile

- **Result:** PASS
- **Date:** 2026-11-21T13:02:56Z
- **Wave:** pkg-000065-20261121-capy-host-02-packaging
- **Evidence:** `capybara/Dockerfile` Present · `CMD ["npm", "start"]` → HOST-01 `node host/start.js` · `.dockerignore` excludes `.env`
- **Suite:** `cd capybara && npm test` → **431 passing** (2026-11-21T13:02:56Z)
- **Smoke:** `docker build -t capybara-host:host02 .` ok · `docker run -e PORT=18080` → `GET /health` 200 `{"ok":true}`
