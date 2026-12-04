# Acceptance verification — task-scr-capybara-t01-debt-path-scope

- **Result:** PASS
- **Date:** 2026-10-26T20:08:14Z

`debtPath.js` sets `DEBT_LOG_ROOT` to `logs/capybara/debt` under `CAPYBARA_ROOT`. `gfl_reality` stays on that root; other modes use `mock/`. `scopeKey` joins mode, chainId, token, and pool. The file name is `<child>.ndjson`.
