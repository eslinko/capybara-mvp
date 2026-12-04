# Acceptance verification — task-scr-capybara-t09-audit-h1-l2-etherscan-v2-client

- **Task:** t09 audit-h1-l2-etherscan-v2-client
- **Gap:** GAP-CAPY04-H1, GAP-CAPY04-L2
- **Result:** PASS
- **Date:** 2026-07-01T20:46:32Z

## Evidence

- `scripts/lib/capybara/indexer/PolygonscanClient.js` — Etherscan V2 `https://api.etherscan.io/v2/api` + `chainid=137`; block-window pagination when offset limit hit
- `scripts/lib/capybara/config/build.js` — optional `POLYGONSCAN_API_BASE`, `POLYGONSCAN_CHAIN_ID`
- `scripts/capybara.env.example` — V2 docs
- `scripts/tests/unit/capybara/polygonscan-indexer.test.js` — V2 URL, chainid, block-window tests
- 95 capybara unit tests PASS (live)

## Commands

```bash
npx mocha 'scripts/tests/unit/capybara/polygonscan-indexer.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
```
