# Story acceptance gate — STORY-SCR-CAPY-DEBT-05-sanctions-closure

- **Story:** Sanctions + closure resolve
- **Package:** `pkg-000039-20261026-capy-debt-05-sanctions-closure.yaml`
- **Result:** PASS
- **Date:** 2026-10-26T21:33:55Z

`cd capybara && npm test` → 255 passing (exit 0). Five new cases in `capybara/tests/unit/debt-sanctions.test.js`. Epic goals stay unchecked. P4 not started. No device control. `ChargeToPoolAction.js` was not edited.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| AC-15, AC-16, AC-17 | PASS |
| Summary shows unresolved closure decisions (FR-09) | PASS |
| Unit: dual sanctions leave/cancel; interrupt + resolve-closure; foreign debt untouched | PASS (255) |

A gadget day displays once. A manual block is not an overdue sanction. Closing to remainder 0 asks leave or cancel. An interrupted dialog keeps the payment. A non-TTY close without decisions writes nothing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
