# Story acceptance gate — STORY-SCR-CAPY-HOST-02-packaging

- **Story:** Packaging Dockerfile + railway.toml
- **Package:** `pkg-000065-20261121-capy-host-02-packaging.yaml`
- **Result:** PASS
- **Date:** 2026-11-21T13:02:56Z

`capybara/Dockerfile` + `.dockerignore` + `railway.toml` Present. CMD/`startCommand` = `npm start` (HOST-01). Image smoke: `GET /health` 200 `{"ok":true}` with runtime `PORT` only; no `.env` in image. AC-H04 honesty in arch `02-packaging-and-ownership.md`. `cd capybara && npm test` → **431 passing**. Live Railway = HOST-03 OOS. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Dockerfile Present; builds image that runs production start (AC-H03) | PASS |
| Image does not require Git-baked secrets for health (AC-H02) | PASS |
| Documented: unit/`npm test` green ≠ Phase 1 host Done (AC-H04) | PASS |
| Thin `railway.toml` committed (start/port wiring) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
docker build -t capybara-host:host02 capybara
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
