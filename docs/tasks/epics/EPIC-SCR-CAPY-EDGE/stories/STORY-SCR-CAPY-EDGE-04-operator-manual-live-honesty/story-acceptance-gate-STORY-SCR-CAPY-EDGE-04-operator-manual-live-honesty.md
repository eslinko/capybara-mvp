# Story acceptance gate — STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty

- **Story:** Operator manual + live-proof honesty
- **Package:** `pkg-000070-20261122-capy-edge-04-operator-manual-live-honesty.yaml`
- **Result:** PASS
- **Date:** 2026-11-22T11:44:40Z

Manual Present: `docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md` (AC-I07). Documents env checklist, `/auth`+bootstrap, `profile.self` probe, `CAPY_POOL_ADDRESS`/`PARENT_ADDRESS` separation, in-memory redeploy residual, REQ-10 pointer. AC-I06 honesty: unit/`npm test` alone ≠ Phase 2 Done. Live: HOST-03 health URL cited Present; remote identity edge = **residual** (no invent PASS). Cross-link from `USER-MANUAL.md`. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Manual Present with bootstrap/verify steps (AC-I07) | PASS |
| Manual states unit-alone ≠ Done (AC-I06) | PASS |
| Documents CAPY_POOL_ADDRESS / PARENT_ADDRESS separation + redeploy residual | PASS |
| Points to REQ-10 for MetaMask POC when Present | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
test -f capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
