# Acceptance verification — task-scr-capybara-t02-provider-init

- **Task:** t02 provider-init
- **Result:** PASS
- **Date:** 2026-06-30T20:05:10Z

## Evidence

- `scripts/lib/capybara/ProviderFactory.js` — `createCapybaraProvider`, `maskPrivateKey`
- JsonRpcProvider from `config.rpc.url`; chainId mismatch → `logger.warn` (no throw)
- RpcProviderManager wired when `chainId === 137`

## Commands

```bash
test -f scripts/lib/capybara/ProviderFactory.js
npx mocha scripts/tests/unit/capybara/provider.test.js --config scripts/tests/.mocharc.json
```
