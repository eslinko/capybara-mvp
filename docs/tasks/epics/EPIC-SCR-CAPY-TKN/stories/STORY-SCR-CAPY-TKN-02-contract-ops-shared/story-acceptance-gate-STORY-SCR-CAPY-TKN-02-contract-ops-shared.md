# Story acceptance gate — STORY-SCR-CAPY-TKN-02-contract-ops-shared

- **Story:** Shared ContractOps module (5* reuse)
- **Package:** `pkg-000019-20261013-capy-tkn-02-contract-ops.yaml`
- **Result:** PASS
- **Date:** 2026-10-13T12:19:50Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Shared module exists and exported for actions 51/52 | PASS | `packages/core/src/contract-ops/index.js` re-exported from `actions/index.js` |
| Artifact path documented; missing file → actionable error | PASS | `ARTIFACT_RELATIVE_PATH`; missing file message contains `compile first` |
| Deployer wallet from `DEPLOYER_*` + `CAPY_RPC_URL` | PASS | `getDeployerWallet` uses `normalizePrivateKey` + `router.provider` |
| Mock vs gfl helpers usable by both actions | PASS | `assertGflOrMockSimulate` / `confirmGflReality` on the actions export |
| No `require("hardhat")` in core path | PASS | hardhat-isolation grep still empty; npm test 161 passing |

## Commands (live verification 2026-10-13T12:19:50Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 161 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
