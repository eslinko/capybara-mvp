# Acceptance verification — task-scr-capybara-t04-architecture-indexer

- **Result:** PASS
- **Date:** 2026-10-14T14:20:07Z

`ARCHITECTURE.md` indexer row says the indexer is optional, `chainid` follows `CAPY_CHAIN_ID`, and a missing key or indexer error falls back to block-scan with a neutral WARN. The row no longer says the indexer is `chainid=137` only. The Polygon retry row on 137 is unchanged.
