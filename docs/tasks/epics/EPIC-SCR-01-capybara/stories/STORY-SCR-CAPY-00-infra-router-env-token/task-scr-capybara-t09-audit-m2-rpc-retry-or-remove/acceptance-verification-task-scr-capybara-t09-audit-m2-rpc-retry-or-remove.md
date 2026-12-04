# Acceptance verification — task-scr-capybara-t09-audit-m2-rpc-retry-or-remove

- **Task:** t09 audit-m2-rpc-retry-or-remove
- **Result:** PASS
- **Date:** 2026-06-30T20:43:07Z

## Evidence

- `CapyToken.js` — `_withRpcRetry` wraps read/transfer/query via `executeWithRateLimitRetry` when `chainId=137`
- `CapybaraRouter.js` — passes `rpcManager` + `chainId` into `CapyToken`
- `capy-token.test.js` — rate-limit retry + provider switch on chainId 137

## Commands

```bash
grep -n rpcManager scripts/lib/capybara/CapybaraRouter.js
grep RateLimitHelpers scripts/lib/capybara/CapyToken.js
npx mocha scripts/tests/unit/capybara/capy-token.test.js --config scripts/tests/.mocharc.json
```
