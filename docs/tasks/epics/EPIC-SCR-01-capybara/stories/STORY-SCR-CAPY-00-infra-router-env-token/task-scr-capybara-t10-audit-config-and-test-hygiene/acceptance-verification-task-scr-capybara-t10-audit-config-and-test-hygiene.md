# Acceptance verification — task-scr-capybara-t10-audit-config-and-test-hygiene

- **Task:** t10 audit-config-and-test-hygiene
- **Result:** PASS
- **Date:** 2026-06-30T20:43:07Z

## Evidence

- `config/build.js` — numeric guard for `CAPY_CHAIN_ID`
- `config/index.js` — `get config()` getter (no stale frozen export)
- `env-config.test.js` — env snapshot/restore; invalid chainId tests
- `config-exit.test.js` — subprocess exit(1) on missing key / invalid chainId

## Commands

```bash
npx mocha scripts/tests/unit/capybara/env-config.test.js scripts/tests/unit/capybara/config-exit.test.js --config scripts/tests/.mocharc.json
npx mocha scripts/tests/unit/capybara/*.test.js --config scripts/tests/.mocharc.json
```
