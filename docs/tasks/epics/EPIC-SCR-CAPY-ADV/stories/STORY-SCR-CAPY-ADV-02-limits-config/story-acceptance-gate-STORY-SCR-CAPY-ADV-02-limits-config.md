# Story acceptance gate — STORY-SCR-CAPY-ADV-02-limits-config

- **Story:** Advance limits config (fail-closed)
- **Package:** `pkg-000045-20261110-capy-adv-02-limits-config.yaml`
- **Result:** PASS
- **Date:** 2026-11-10T13:58:13Z

`advanceLimits.js` loads a file separate from `debt-limits.json`. Missing or invalid caps throw `EADVANCE_LIMITS`. `checkNewAdvance` denies a second open advance at `max_open` 1 and records the violation when an override reason allows it. Example `config/advance-limits.example.json` has no family secrets. `npm test` 276 passing. Epic goals stay unchecked. P4 is not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| AC-02 unit: max_open violation → deny; override+reason → allow + violation recorded (при вызове из issue) | PASS |
| Invalid/missing required semantics → clear error | PASS |
| Example in Git; no family secrets; not merged into `debt-limits.json` | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
