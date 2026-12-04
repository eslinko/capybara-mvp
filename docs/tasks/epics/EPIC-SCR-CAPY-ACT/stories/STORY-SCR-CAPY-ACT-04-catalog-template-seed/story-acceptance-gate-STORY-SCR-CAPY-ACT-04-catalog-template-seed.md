# Story acceptance gate — STORY-SCR-CAPY-ACT-04-catalog-template-seed

- **Story:** Catalog template seed (family inventory)
- **Package:** `pkg-000011-20260928-capy-act-04-template-seed.yaml`
- **Result:** PASS
- **Date:** 2026-09-28T14:27:21Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| ≥3 template entries on disk with stable ids | PASS | `systems.json` templates: `entrega-1.1`, `dictant-ru-1`, `sr-1` |
| Each template resolves metric rule via cascade (unit or loader check) | PASS | `family-catalog.test.js` source=`template` for all 3 |
| INDEX/concept cross-link updated if paths change | PASS | concept §8 + `family-catalog/README.md` howto; INDEX Done |
| No code change to actions 0–3 behavior | PASS | no edits under `actions/`; suite 147 green (actions regression intact) |

## Commands (live verification 2026-09-28T14:27:21Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
# → 147 passing
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
