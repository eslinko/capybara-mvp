# Acceptance verification — task-scr-capybara-t01-journal-schema-writer

- **Result:** PASS
- **Date:** 2026-10-13T13:20:53Z

Mock and `gfl_reality` both call `appendTypedLedgerEntry`. `token_deployed` includes `ts`, `mode`, `deployer`, `address` or `wouldDeploy`, `txHash`, `chainId`. `token_minted` includes `ts`, `mode`, `token`, `to`, `amountHuman`, `amountWei`, `txHash`, `mock`. Paths stay `logs/capybara/` and `logs/capybara/mock/`. `docs/LOGGING.md` §1.4 lists both types.
