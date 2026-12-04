# Acceptance verification — task-scr-capybara-t01-add-dep-to-capybara-core

- **Result:** PASS
- **Date:** 2026-11-24T14:42:02Z
- **Wave:** pkg-000081-20261124-capy-sbport-03-supabase-js-packaging
- **Evidence:** `packages/core/package.json` declares `@supabase/supabase-js` · lockfile Present · `require('@supabase/supabase-js').createClient` function
- **Check:** npm test 504 · host-supabase-js-packaging.test.js
