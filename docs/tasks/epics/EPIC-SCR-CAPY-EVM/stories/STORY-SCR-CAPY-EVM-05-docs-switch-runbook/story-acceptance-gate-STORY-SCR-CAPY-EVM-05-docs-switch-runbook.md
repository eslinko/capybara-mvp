# Story acceptance gate — STORY-SCR-CAPY-EVM-05-docs-switch-runbook

- **Story:** USER-MANUAL + ARCHITECTURE switch-network runbook
- **Package:** `pkg-000027-20261014-capy-evm-05-docs-switch-runbook.yaml`
- **Result:** PASS
- **Date:** 2026-10-14T14:20:07Z

Docs-only. `npm test` not required. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| USER-MANUAL: Switch network runbook (A+B+C) | PASS |
| SCANNER_API_* + POLYGONSCAN_* aliases описаны | PASS |
| ARCHITECTURE согласован с Q2/Q3/Q5 | PASS |
| Mint HTML = out (Q6=A) | PASS |
| Нет секретов / private keys в доках | PASS |
| Doc review: links resolve; no secrets | PASS |
| Dry-read runbook оператором | PASS |

Evidence: `capybara/docs/manuals/USER-MANUAL.md` §Switch network (EVM); env table `NETWORK_SCANNER` / `SCANNER_API_*` / `POLYGONSCAN_*`; `capybara/docs/ARCHITECTURE.md` indexer row uses `CAPY_CHAIN_ID`. HTML mint note names Phase F. Examples use `YOUR_EVM_RPC_HOST` and `https://dogeos-testnet.l2scan.co/`.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
