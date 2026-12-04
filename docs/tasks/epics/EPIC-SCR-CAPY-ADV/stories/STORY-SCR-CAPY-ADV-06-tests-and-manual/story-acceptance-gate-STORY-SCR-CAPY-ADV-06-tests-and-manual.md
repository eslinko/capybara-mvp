# Story acceptance gate — STORY-SCR-CAPY-ADV-06-tests-and-manual

- **Story:** Tests + USER-MANUAL / docs
- **Package:** `pkg-000049-20261110-capy-adv-06-tests-and-manual.yaml`
- **Result:** PASS
- **Date:** 2026-11-10T17:58:00Z

Offline matrix `tests/unit/advance-ac-matrix.test.js` covers AC-01…AC-12 in mock. `tests/unit/advance-debt-regression.test.js` pays without `CAPYBARA_ADVANCE_ID` and then runs issue, settle, and forgive. The debt fixture bytes stay the same. No live transfer. USER-MANUAL documents action 7 and the formula `баланс_сейчас + сумма_payout ≥ остаток_аванса`. LOGGING documents `logs/capybara/advance/…` and the mock subdirectory. ARCHITECTURE points at `docs/architecture/02-activity-payout-advance/`. `npm test` 308 passing (was 295). Epic goals stay unchecked. P4 is not started.

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| AC matrix documented + tested where possible; `npm test` green | PASS | `advance-ac-matrix.test.js` AC-01…AC-12; `npm test` 308 |
| Manual documents action 7 ops + action 4 ADVANCE_ID preflight formula | PASS | `docs/manuals/USER-MANUAL.md` action 7 and the formula |
| LOGGING: `logs/capybara/advance/…` | PASS | `docs/LOGGING.md` advance table, including mock |

## Commands (live verification 2026-11-10T17:58:00Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
