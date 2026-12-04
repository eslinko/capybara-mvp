# Story acceptance gate — STORY-SCR-CAPY-ADV-01-journal-and-projection

- **Story:** Advance journal + remainder projection
- **Package:** `pkg-000044-20261110-capy-adv-01-journal-and-projection.yaml`
- **Result:** PASS
- **Date:** 2026-11-10T12:34:55Z

`packages/core/src/advance/` writes only under the Advance root. Issue stays open; settle-intent and settle-pending do not close; settle-settled and forgive set remainder to 0. A corrupt line throws `EADVANCE_CORRUPT`. `tests/unit/advance-journal.test.js`. `npm test` 273 passing. Debt and payment files are not written. Epic goals stay unchecked. P4 is not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: issue → open remainder; settle/forgive events → 0 (foundation AC-01/07) | PASS |
| Mock vs prod paths isolated (prep AC-09) | PASS |
| Scope/child isolation (prep AC-12) | PASS |
| Debt + payment NDJSON unchanged by Advance writer (prep AC-11) | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
