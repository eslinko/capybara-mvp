# Story acceptance gate — STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address

- **Story:** Terminal POC (`CAPY_POOL_ADDRESS` → Sign → `/result`)
- **Package:** `pkg-000077-20261124-capy-wproof-05-terminal-poc-pool-address.yaml`
- **Result:** PASS
- **Date:** 2026-11-24T08:40:44Z

POC Present: `cli/wallet-address-proof-poc.js` + npm `wallet-proof-poc`. Mint → print URL → poll `/result` only; exit 0 on `ok`; fail-closed first of timeout or 4xx; reject keeps pending. Safe OK print (no bearer/secret). `npm test` **482 passing**. **Live human MetaMask terminal prove = Residual** (no private-key auto-sign · not invented PASS). AC-W03 / REQ-09 bind honesty residual. Phase 2 Done not claimed. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Terminal POC Present per AC-W06 | PASS (CLI Present · unit harness) · live human Sign Residual |
| Successful proof → usable dual-auth session for gated calls when configured (AC-W03) — honesty if bind residual | PASS (honesty residual noted in POC stdout) · live bind Residual |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
cd capybara && npm run wallet-proof-poc
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
