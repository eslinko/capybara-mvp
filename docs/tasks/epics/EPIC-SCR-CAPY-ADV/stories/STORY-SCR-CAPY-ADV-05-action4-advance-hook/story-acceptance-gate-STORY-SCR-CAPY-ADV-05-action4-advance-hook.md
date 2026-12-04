# Story acceptance gate — STORY-SCR-CAPY-ADV-05-action4-advance-hook

- **Story:** Action 4 ADVANCE_ID hook + preflight
- **Package:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook.yaml`
- **Result:** PASS
- **Date:** 2026-11-10T17:27:09Z

Without `CAPYBARA_ADVANCE_ID`, action 4 pays and leaves the advance open. With the id, preflight requires `balance now + payout >= remainder` before any journal write. One confirm shows the payout and the clawback. Cancel writes nothing. A passing preflight pays the full amount, then the shared settle path closes the advance without a second confirm. A short balance writes neither payout nor settle. The Debt sentinel bytes stay unchanged. `npm test` 294 passing (was 289). Epic goals stay unchecked. P4 is not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| AC-03, AC-04, AC-05 | PASS |
| Combined preview shows payout + clawback | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
