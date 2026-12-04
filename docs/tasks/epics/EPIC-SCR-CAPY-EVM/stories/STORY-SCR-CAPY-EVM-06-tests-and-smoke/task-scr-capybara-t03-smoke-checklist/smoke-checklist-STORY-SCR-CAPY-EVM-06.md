# Smoke checklist — STORY-SCR-CAPY-EVM-06

- **Result:** abort-allowed
- **Date:** 2026-10-14T14:47:37Z
- **Signed by:** P3 execute fence (operator command to run the smoke)
- **`.env`:** not edited and not committed

| Step | Result |
|---|---|
| 1. Local env: DogeOS RPC, `CAPY_CHAIN_ID=6281971`, token and wallets | Present. Process overlay `CAPY_MODE=mock` so the file mode was not used and no transfer was sent. Provider log: `chainId=6281971`. |
| 2. No `SCANNER_API_KEY` / `POLYGONSCAN_API_KEY` → neutral WARN | Both keys unset. Log: `Indexer API key не задан — сверка через полный скан RPC (медленно)`. The line does not require Polygonscan. |
| 3. Action 2 blockscan or time abort | Time abort. Window `2026-10-14` → `2026-10-14` (1 day), wallet `tristan`. WARN appeared, then the scan had no further line after about 90s, and the process was stopped. Q2=A allows this. |
| 4. Fast API path | Not required and not used. |

No private key, RPC host, or address is written here.
