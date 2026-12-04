# Acceptance verification — task-scr-capybara-t02-derive-effective-source

- **Result:** PASS
- **Date:** 2026-10-20T11:39:35Z

`resolveActualSource`: `blockscan` wins. Otherwise `resolveScannerApiKey` → `indexer`. Otherwise `journal`. `POLYGONSCAN_API_KEY` alone still counts as a key. `journal` and `indexer` modes do not override that key rule.
