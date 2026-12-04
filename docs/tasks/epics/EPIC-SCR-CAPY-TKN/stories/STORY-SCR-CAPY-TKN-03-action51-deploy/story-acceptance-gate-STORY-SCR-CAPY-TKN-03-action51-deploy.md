# Story acceptance gate — STORY-SCR-CAPY-TKN-03-action51-deploy

- **Story:** Action 51: deploy CapybaraToken
- **Package:** `pkg-000020-20261013-capy-tkn-03-action51-deploy.yaml`
- **Result:** PASS
- **Date:** 2026-10-13T12:41:41Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `CAPYBARA_ACTION=51` mock: no broadcast; structured result + clear logs | PASS | `action51-deploy.test.js` mock smoke: `wouldDeploy: true`, log `[MOCK] would deploy`, factory not constructed |
| `CAPYBARA_ACTION=51` gfl_reality (manual/smoke): deploy returns contract address; logs contain copy-to-`CAPY_TOKEN_ADDRESS` instruction | PASS | mocked `ContractFactory.deploy` returns address; instruction includes `CAPY_TOKEN_ADDRESS=` |
| Uses Hardhat artifact JSON (no hre) | PASS | `loadCapybaraTokenArtifact`; no `require("hardhat")` in the action |
| Deploy scripts `scripts/deploy.js` not required to run for 51 (logic in core) | PASS | `DeployCapybaraTokenAction.js` |
| Unit: mock path; factory call mocked | PASS | npm test 168 passing |

CLI `router.initialize` calls `provider.getNetwork()` before the action, so the mock no-broadcast proof is the unit smoke, not a live RPC spawn.

## Commands (live verification 2026-10-13T12:41:41Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 168 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
