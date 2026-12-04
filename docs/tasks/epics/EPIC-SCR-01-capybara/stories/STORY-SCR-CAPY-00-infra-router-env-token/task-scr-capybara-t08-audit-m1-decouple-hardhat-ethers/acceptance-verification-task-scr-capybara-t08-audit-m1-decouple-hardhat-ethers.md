# Acceptance verification — task-scr-capybara-t08-audit-m1-decouple-hardhat-ethers

- **Task:** t08 audit-m1-decouple-hardhat-ethers
- **Result:** PASS
- **Date:** 2026-06-30T20:43:07Z

## Evidence

- `ProviderFactory.js`, `CapyToken.js` — `require('ethers')` instead of `require('hardhat')`
- `RpcProviderManager.js` — same decouple (transitive capybara load path)
- `hardhat-isolation.test.js` — subprocess proves deploy env keys unchanged after require

## Commands

```bash
grep -r "require('hardhat')" scripts/lib/capybara/ || echo "no hardhat require"
npx mocha scripts/tests/unit/capybara/hardhat-isolation.test.js --config scripts/tests/.mocharc.json
```
