# Acceptance verification — task-scr-capybara-t04-gfl-mint-receipt-log

- **Result:** PASS
- **Date:** 2026-10-13T13:02:53Z

`gfl_reality` calls `confirmGflReality` before `contract.mint`. A non-TTY session throws `TTY_REQUIRED` and does not construct the contract. After TTY `да`, the mocked mint waits and the log contains `mint tx <hash>`. Readable `owner()` that is not the deployer throws before `mint`. Journal shape `token_minted` is on the result only; NDJSON flush stays TKN-05.
