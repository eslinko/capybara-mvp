# Story acceptance gate — STORY-SCR-CAPY-HOST-01-host-entry-health

- **Story:** Thin host entry + health
- **Package:** `pkg-000064-20261121-capy-host-01-host-entry-health.yaml`
- **Result:** PASS
- **Date:** 2026-11-21T12:57:31Z

`capybara/host/` — health.js + server.js + start.js; `package.json` `start` → `node host/start.js`. Tests: `tests/unit/host-entry-health.test.js`. `cd capybara && npm test` → **431 passing**. Live smoke: PORT set → GET /health 200 `{"ok":true}`. Dockerfile/Railway OOS (HOST-02/03). P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Local/prod-entry: process listens on PORT; missing PORT → fail-closed | PASS |
| `GET /health` → 200; body minimal ok; no secrets leaked (AC-H02) | PASS |
| `npm run start` runs host entry, not CLI (AC-H03) | PASS |
| Unit or thin harness for health handler without requiring Railway | PASS |
| No money/pool keys required in browser/ChatGPT for this story (AC-H05) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
