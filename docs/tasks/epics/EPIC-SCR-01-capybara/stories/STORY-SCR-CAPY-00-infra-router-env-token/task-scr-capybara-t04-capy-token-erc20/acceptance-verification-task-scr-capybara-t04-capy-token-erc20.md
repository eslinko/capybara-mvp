# Acceptance verification — task-scr-capybara-t04-capy-token-erc20

- **Task:** t04 capy-token-erc20
- **Result:** PASS
- **Date:** 2026-06-30T20:05:10Z

## Evidence

- `scripts/lib/capybara/erc20-minimal-abi.js` — minimal ABI in-code
- `scripts/lib/capybara/CapyToken.js` — getBalance, getDecimals, getSymbol, transfer, queryTransfers
- New `ethers.Wallet` per transfer call

## Commands

```bash
test -f scripts/lib/capybara/CapyToken.js
npx mocha scripts/tests/unit/capybara/capy-token.test.js --config scripts/tests/.mocharc.json
```
