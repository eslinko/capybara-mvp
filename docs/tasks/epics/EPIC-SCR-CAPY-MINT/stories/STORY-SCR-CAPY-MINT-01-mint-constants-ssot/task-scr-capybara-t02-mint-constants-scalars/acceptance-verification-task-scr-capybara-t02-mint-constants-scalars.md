# Acceptance verification — task-scr-capybara-t02-mint-constants-scalars

- **Task:** t02 mint-constants-scalars
- **Result:** PASS
- **Date:** 2026-10-12T10:10:31Z
- **Wave:** `pkg-000012-20261012-capy-mint-01-constants`

## Evidence

- `CAPY_TOKEN_ADDRESS` = `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a` (matches `capybara-mint-v2.html` L404)
- `POLYGON_RPC_URL` = Ankr placeholder `YOUR_ANKR_API_KEY`; comment notes `polygon-rpc.com` 401
- `POLYGON_TX_EXPLORER_BASE` = `https://polygonscan.com/tx/`; `TOKEN_DECIMALS` = 8; `POLYGON_CHAIN_ID` = 137
- No `PRIVATE_KEY`; no real API key

## Commands

```bash
rg -n 'CAPY_TOKEN_ADDRESS|POLYGON_RPC_URL|PRIVATE_KEY' capybara/scripts/capybara-mint-config.js
```
