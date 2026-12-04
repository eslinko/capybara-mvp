# Story acceptance gate — STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface

- **Story:** Operator surface for `npm start` + `.env`
- **Package:** `pkg-000072-20261122-capy-edge-06-npm-start-env-operator-surface.yaml`
- **Result:** PASS
- **Date:** 2026-11-22T13:09:28Z

Manual §2.1 Present: host loads `CAPYBARA_DOTENV_PATH` via `loadHostDotenv` before `main()`; local flow `npm start` (no shell dance required). §3 prerequisite aligned. `.env.example` documents `PORT` + `SUPABASE_URL` / `SUPABASE_SECRET_KEY` (+ SERVICE_ROLE alias note) + `CAPY_BEARER_SECRET` placeholders (no secrets). Analysis §5/§6 Follow-up EDGE-05/06 residual closed. AC-I06: docs alone ≠ Phase 2 Done / remote edge PASS. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Manual §2.1 states host loads CAPYBARA_DOTENV_PATH on entry; local flow is npm start | PASS |
| Manual §3 prerequisite matches §2.1 (no disk .env alone insufficient after EDGE-05) | PASS |
| .env.example documents PORT + auth keyMap placeholders (no secrets) | PASS |
| Analysis follow-up note points to EDGE-05/06 when auto-load Present | PASS |
| Do not claim Phase 2 Done / remote edge PASS from docs alone (AC-I06) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
rg -n "CAPYBARA_DOTENV_PATH|loadHostDotenv" capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md
rg -n "PORT|SUPABASE_|CAPY_BEARER" capybara/.env.example
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
