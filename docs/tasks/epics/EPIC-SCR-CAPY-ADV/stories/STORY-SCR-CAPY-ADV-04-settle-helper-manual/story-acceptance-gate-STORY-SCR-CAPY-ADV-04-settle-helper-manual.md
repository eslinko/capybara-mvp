# Story acceptance gate — STORY-SCR-CAPY-ADV-04-settle-helper-manual

- **Story:** Settle-helper + manual settle + intent
- **Package:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual.yaml`
- **Result:** PASS
- **Date:** 2026-11-10T17:01:29Z

Manual settle claws the full open remainder back to the pool. Mock writes `settle-intent` then `settle-settled` with a `mock:` hash and does not transfer. A short child balance and a receipt that is not success leave the advance open. A second settle and a forgive after close throw `advance is already closed`. Payment and Debt bytes stay unchanged. An open pending settle finishes without a second transfer. `npm test` 288 passing (was 283). Epic goals stay unchecked. P4 is not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| AC-06 manual settle after payout without ID | PASS |
| AC-08, AC-09, AC-11 | PASS |
| Insufficient balance → error, advance stays open | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
