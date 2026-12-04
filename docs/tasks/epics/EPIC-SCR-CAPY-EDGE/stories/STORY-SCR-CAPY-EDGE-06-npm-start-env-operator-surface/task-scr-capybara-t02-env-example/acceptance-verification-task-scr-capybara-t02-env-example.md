# Acceptance verification — task-scr-capybara-t02-env-example

- **Result:** PASS
- **Date:** 2026-11-22T13:09:28Z
- **Wave:** pkg-000072-20261122-capy-edge-06-npm-start-env-operator-surface
- **Evidence:** `.env.example` has PORT · SUPABASE_URL · SUPABASE_SECRET_KEY (+ SERVICE_ROLE alias note) · CAPY_BEARER_SECRET placeholders
- **Check:** `rg -n "PORT|SUPABASE_|CAPY_BEARER" capybara/.env.example`
