# Story acceptance gate — STORY-SCR-CAPY-HOST-03-railway-live-health

- **Story:** Railway topology + live health
- **Package:** `pkg-000066-20261121-capy-host-03-railway-live-health.yaml`
- **Result:** PASS
- **Date:** 2026-11-21T13:13:38Z
- **Remote health:** **Present** (not residual / not BLOCKED)

Railway project **Capybara** (`392ddb0c-3b4a-486b-854d-194bb054b32a`) + one service **host** (`51b3ff02-fad6-48e5-9d0b-81249c7818e5`). Deploy via HOST-02 `Dockerfile`/`railway.toml` (`railway up`) · deployment `4c3626f1-…` SUCCESS. `GET https://host-production-54a9d4ce.up.railway.app/health` → **200** `{"ok":true}`. AC-H04 honesty documented. `cd capybara && npm test` → **431 passing**. Ids from MCP create + CLI (not invented). P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Topology documented: 1 project Capybara + 1 service (AC-H06) | PASS |
| Remote health returns OK on deployed service (AC-H01) | PASS |
| Explicit residual label if only local health proven — then AC-H01 not Done | PASS (N/A — remote Present; honesty still documents local/`npm test` insufficient alone) |
| npm test alone not claimed as Phase 1 Done (AC-H04) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
curl -sS https://host-production-54a9d4ce.up.railway.app/health
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
