# Acceptance verification — task-scr-capybara-t03-provider-wallet-contract-mint

- **Result:** PASS
- **Date:** 2026-10-12T10:18:04Z
- **Wave:** `pkg-000013-20261012-capy-mint-02-extract`

`JsonRpcProvider(POLYGON_RPC_URL)`, `Wallet`, `Contract(CAPY_TOKEN_ADDRESS, MINT_ABI)`, `parseUnits` + `mint` + optional gasPrice gwei, `tx.wait()`, return `{ hash, receipt }`. No `.deploy(`.
