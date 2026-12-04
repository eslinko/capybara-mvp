# Acceptance verification — task-scr-capybara-t01-env-loader-config

- **Task:** t01 env-loader-config
- **Result:** PASS
- **Date:** 2026-06-30T20:05:10Z

## Evidence

- `scripts/lib/capybara/env-path.js` — `CAPYBARA_DOTENV_PATH` → `scripts/capybara.env`
- `scripts/lib/capybara/config/build.js` — `REQUIRED_KEYS`, `validateCapybaraEnv`, `loadAndValidateConfig`
- `scripts/lib/capybara/config/index.js` — dotenv load on require
- `scripts/capybara.env.example` — all keys documented

## Commands

```bash
test -f scripts/lib/capybara/env-path.js
test -f scripts/lib/capybara/config/index.js
npx mocha scripts/tests/unit/capybara/env-config.test.js --config scripts/tests/.mocharc.json
```
