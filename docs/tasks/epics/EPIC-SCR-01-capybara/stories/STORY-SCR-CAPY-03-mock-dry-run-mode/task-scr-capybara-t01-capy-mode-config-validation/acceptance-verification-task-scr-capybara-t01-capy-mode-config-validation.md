# Acceptance verification — task-scr-capybara-t01-capy-mode-config-validation

- **Task:** t01 capy-mode-config-validation
- **Result:** PASS
- **Date:** 2026-07-01T06:57:09Z

## Evidence

- `scripts/lib/capybara/config/build.js` — `resolveCapyMode`, `ALLOWED_CAPY_MODES`, validation in `validateCapybaraEnv`, `config.mode` in `buildConfigFromEnv`
- `scripts/capybara.env.example` — `CAPY_MODE` documented
- `scripts/tests/unit/capybara/env-config.test.js` — default mock, gfl_reality, invalid mode

## Commands

```bash
grep -n CAPY_MODE scripts/capybara.env.example
npx mocha 'scripts/tests/unit/capybara/env-config.test.js' --config scripts/tests/.mocharc.json
```
