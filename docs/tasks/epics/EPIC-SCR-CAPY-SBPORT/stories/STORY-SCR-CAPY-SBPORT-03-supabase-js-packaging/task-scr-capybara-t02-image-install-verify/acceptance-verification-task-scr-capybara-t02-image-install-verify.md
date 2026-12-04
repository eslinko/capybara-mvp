# Acceptance verification — task-scr-capybara-t02-image-install-verify

- **Result:** PASS
- **Date:** 2026-11-24T14:42:02Z
- **Wave:** pkg-000081-20261124-capy-sbport-03-supabase-js-packaging
- **Evidence:** Dockerfile COPY core package.json + `npm install --omit=dev --workspace=@capybara/core` · comments name supabase-js
- **Check:** unit packaging · npm 504
