# Run summary — STORY-SCR-CAPY-DEBT-10 P6 gap (`capydebt10_dec21_p5_gap`)

- **Date:** 2026-12-21
- **Verified:** `2026-12-21T13:25:18Z`
- **Package tip (unchanged):** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show`
- **Gap satellite:** `pkg-000221-20261221-capy-debt-10-p5-gap` · `activation: none`
- **Wave:** t05 → t06 P6 CLOSED · OPEN P4 gaps **0**
- **Lock:** §Now REQ-08 · MHARD-12/13 **BLOCKED** · ≠ lifecycle DONE · ≠ Live Pass / REQ-01 Accept

## Gaps closed

| Gap | Task |
|-----|------|
| F-DOC-02 | t05 backlog Verified sync |
| F-DOC-03 | t05 pipeline Verified sync |
| F-DOC-04 | t05 `activeFines` naming in backlog T/solution |
| F-COV-01 | t06 `harvestFineId` unit contract |

**WAIVED (unchanged):** F-INFO-01 reason=out-of-DoD (E35 → MHARD-16)

## Product (t06)

- `scripts/mhard12-matrix-e2e.js` — export `harvestFineId` (behavior unchanged)
- `tests/unit/debt10-fine-event-id-soft.test.js` — calls `harvestFineId` · **4/4** pass

## Commands

```bash
cd capybara && npx mocha tests/unit/debt10-fine-event-id-soft.test.js
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

## Handoff

Product AC **yes** · OPEN gap-list **0** · await OP **P7** / **P8** (not executed here)