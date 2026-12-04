# Story acceptance gate — STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix

- **Story:** Operator manual + dual-channel test matrix
- **Package:** `pkg-000078-20261124-capy-wproof-06-operator-manual-dual-channel-matrix.yaml`
- **Result:** PASS
- **Date:** 2026-11-24T08:47:38Z

Umbrella operator manual Present (`WALLET-ADDRESS-PROOF-OPERATOR.md`) · dual-channel matrix Present (`WALLET-ADDRESS-PROOF-DUAL-CHANNEL-MATRIX.md`) · AC-W05 honesty explicit (minimal client · login≠money · Phase 4 MCP pointer · REQ-08 AC-I07). Live MetaMask Channel A/B = **Residual NOT RUN** — not invented PASS. Phase 2 Done not claimed from docs alone. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Operator manual section Present after stories (AC-W07) | PASS (OPERATOR.md Present · both channels + fail paths + POC) |
| Test matrix covers both channels (AC-W08) | PASS (matrix Present · A+B rows · arch-03 scenarios · live Residual) |
| Explicit minimal-client / Phase 4 MCP residual (AC-W05) | PASS (OPERATOR §7 · matrix §5) |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
