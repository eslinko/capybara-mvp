# Acceptance verification — task-scr-capybara-t03-mint-abi-fragment

- **Task:** t03 mint-abi-fragment
- **Result:** PASS
- **Date:** 2026-10-12T10:10:31Z
- **Wave:** `pkg-000012-20261012-capy-mint-01-constants`

## Evidence

- `MINT_ABI` human-readable `function mint(address to, uint256 amount)`
- Optional views `decimals` / `symbol` / `owner` documented in the file header
- No `require("hardhat")`; no `artifacts/`

## Commands

```bash
rg -n 'mint\\(address|hardhat|artifacts/' capybara/scripts/capybara-mint-config.js
```
