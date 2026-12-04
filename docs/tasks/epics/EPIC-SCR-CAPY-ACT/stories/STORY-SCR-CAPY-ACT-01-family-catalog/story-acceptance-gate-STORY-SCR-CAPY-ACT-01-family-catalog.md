# Story acceptance gate — STORY-SCR-CAPY-ACT-01-family-catalog

- **Story:** Family catalog: systems.json + metric/payout rules
- **Package:** `pkg-000008-20260928-capy-act-01-family-catalog.yaml`
- **Result:** PASS
- **Date:** 2026-09-28T13:44:06Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Файл `capybara/config/family-catalog/systems.json` существует и валиден (схема/парсер не падает) | PASS | `capybara/config/family-catalog/systems.json`; `loadFamilyCatalog()` in `packages/core/src/family-catalog/load.js`; unit load PASS |
| Unit: cascade override (subtype перебивает system) — green | PASS | `tests/unit/family-catalog.test.js` cascade; `packages/core/src/family-catalog/resolve.js` |
| Unit: `score_digit_scale` — `10`→1000, `7.22`→722, `7.2226`→72226, `0`→ no payout amount | PASS | `packages/core/src/family-catalog/scoreDigitScale.js`; unit score_digit_scale |
| Unit: `ru` payout mode = custom_only (auto throws / returns null по контракту loader) | PASS | `computeAutoPayoutAmount`→null; `requireAutoPayoutAmount` throws; unit ru custom_only |
| Документация ссылки: concept + README-однострочник рядом с каталогом (опц. `family-catalog/README.md`) | PASS | `capybara/config/family-catalog/README.md` |

## Commands (live verification 2026-09-28T13:44:06Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
# → 122 passing
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
