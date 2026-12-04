# Story acceptance gate — STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status

- **Story:** CLI action 7 + issue / forgive / summary / show
- **Package:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status.yaml`
- **Result:** PASS
- **Date:** 2026-11-10T15:42:28Z

Action 7 routes `issue`, `forgive`, `summary`, and `show`. `settle` is rejected. Mock issue of 400 writes `tx_hash` and leaves the advance open; a failed pool transfer writes nothing. Forgive stores the reason, sets remainder to 0, and a second forgive errors. Summary and show use stdout JSON and stderr human text. Debt bytes stay unchanged. `npm test` 281 passing. Epic goals stay unchecked. P4 is not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Action 7 routes; invalid sub-op → clear error | PASS |
| AC-01, AC-07, AC-08 (forgive path), AC-10, AC-11 (Debt untouched) | PASS |
| AC-09 mock issue/forgive: no live tx; prod advance journal untouched | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
