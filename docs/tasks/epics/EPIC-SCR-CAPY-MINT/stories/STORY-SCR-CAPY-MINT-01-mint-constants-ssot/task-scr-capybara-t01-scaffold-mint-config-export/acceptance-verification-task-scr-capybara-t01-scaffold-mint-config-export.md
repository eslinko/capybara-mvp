# Acceptance verification — task-scr-capybara-t01-scaffold-mint-config-export

- **Task:** t01 scaffold-mint-config-export
- **Result:** PASS
- **Date:** 2026-10-12T10:10:31Z
- **Wave:** `pkg-000012-20261012-capy-mint-01-constants`

## Evidence

- `capybara/scripts/capybara-mint-config.js` exists
- Export: `globalThis.CapyMintConfig` (browser `window.CapyMintConfig` via `<script src>`)
- Header comment: «mint UI only; не Hardhat deploy»
- HTML not wired (MINT-03)

## Commands

```bash
test -f capybara/scripts/capybara-mint-config.js
node -e "require('./capybara/scripts/capybara-mint-config.js'); console.log(global.CapyMintConfig.CAPY_TOKEN_ADDRESS)"
```
