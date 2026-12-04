# Acceptance verification — task-scr-capybara-t01-polygonscan-config

- **Task:** t01 polygonscan-config
- **Result:** PASS
- **Date:** 2026-07-01T20:04:01Z

## Evidence

- `scripts/lib/capybara/config/build.js` — `resolvePolygonscanApiKey`, `isValidPolygonscanApiKeyShape`, optional validation, `config.polygonscanApiKey`
- `scripts/capybara.env.example` — `POLYGONSCAN_API_KEY` documented
- `scripts/tests/unit/capybara/env-config.test.js` — optional key, invalid format

## Commands

```bash
grep -n POLYGONSCAN scripts/capybara.env.example
npx mocha 'scripts/tests/unit/capybara/env-config.test.js' --config scripts/tests/.mocharc.json
```
