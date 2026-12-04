# Story acceptance gate — STORY-SCR-CAPY-ACT-03-action4-payouts-cli

- **Story:** CAPYBARA_ACTION=4 Payouts CLI
- **Package:** `pkg-000010-20260928-capy-act-03-action4.yaml`
- **Result:** PASS
- **Date:** 2026-09-28T14:16:37Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `CAPYBARA_ACTION=4` … в mock: journal `activity_validated` (+ `payout` если amount>0) | PASS | `ActivityPayoutAction.js` + unit mock journal pair |
| CIDEAD auto: score `8.5` → amount по `score_digit_scale`; score `0` → нет payout row | PASS | `resolveActivityPayoutAmount`; unit 8.5→85; score 0 → 1 line |
| RU: без custom amount при запросе payout → понятная ошибка; с custom — ok | PASS | unit RU throw / custom ok |
| Transfer fail path → rollback (unit/mock) | PASS | unit transfer fail → rolledBack, 0 lines |
| Actions 0–3 regression: baseline tests still green | PASS | full `npm test` **146 passing** |
| USER-MANUAL documents action 4 | PASS | `docs/manuals/USER-MANUAL.md` § действие 4 |

## Commands (live verification 2026-09-28T14:16:37Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
# → 146 passing
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
