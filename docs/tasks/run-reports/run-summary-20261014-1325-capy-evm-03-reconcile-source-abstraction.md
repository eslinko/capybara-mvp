# Run summary — CAPY-EVM-03 reconcile source

- **Date:** 2026-10-14T13:25:36Z
- **Package:** pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction
- **Gate:** PASS
- **npm test:** 188 passing
- **Closed tasks:** 6 (t01–t06). t06 rename skipped; aliases and neutral WARN satisfy AC.

`SCANNER_API_*` is read first. `POLYGONSCAN_API_KEY` / `POLYGONSCAN_API_BASE` remain aliases. Success source is `indexer`. No key and indexer error fall back to `blockscan`. No `SCANNER_DRIVER`. P4 not started.
