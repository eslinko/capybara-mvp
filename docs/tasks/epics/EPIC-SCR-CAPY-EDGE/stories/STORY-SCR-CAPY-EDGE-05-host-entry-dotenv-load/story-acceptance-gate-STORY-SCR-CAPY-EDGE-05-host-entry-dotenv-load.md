# Story acceptance gate — STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load

- **Story:** Host entry loads package `.env` on `npm start`
- **Package:** `pkg-000071-20261122-capy-edge-05-host-entry-dotenv-load.yaml`
- **Result:** PASS
- **Date:** 2026-11-22T13:02:43Z

`host/loadHostDotenv.js` Present: `CAPYBARA_DOTENV_PATH` + dotenv `override: false`. `host/start.js` `require.main` loads dotenv before `main()`. Missing file silent. No secret dump (AC-H02/AC-I05). Unit `host-entry-dotenv.test.js` green. `npm test` **460 passing**. Phase 2 Done not claimed (AC-I06). EDGE-06 / live Railway OOS. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| npm start with filled package .env does not fail identity ops solely because .env was never loaded | PASS |
| Loader uses CAPYBARA_DOTENV_PATH (not invent a second path SSOT) | PASS |
| Existing process.env keys are not overwritten by file values | PASS |
| Absent .env does not crash entry (silent skip) | PASS |
| No secret / env dump in start logs (AC-H02 / AC-I05) | PASS |
| Unit/wire green; do not claim Phase 2 Done from this story alone (AC-I06) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
