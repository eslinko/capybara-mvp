# Run summary — STORY-SCR-CAPY-DEBT-10 P3 execute Soft≠Live

- **Date:** 2026-12-21
- **Verified:** `2026-12-21T13:19:36Z`
- **Package:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show.yaml`
- **Wave:** t01–t04 P3 CLOSED · gate PASS (unit) Soft≠Live
- **Lock:** MHARD-12/13 **BLOCKED** unchanged · ≠ Live Pass · ≠ REQ-01 Accept · ≠ lifecycle DONE · §Now REQ-08 · E35 → MHARD-16

## Product

- `packages/core/src/soa/debtLedgerOrchestratorService.js` — `fine()` returns `fineId: written.event.event_id`
- `packages/core/src/soa/debtLedgerReadService.js` — `activeFines` on card (`fineId`, `amount`, `reason`; skips cancelled)
- `tests/unit/debt10-fine-event-id-soft.test.js` — **4** passing

## Commands

```bash
cd capybara && npx mocha tests/unit/debt10-fine-event-id-soft.test.js
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

## Await

OP **P4** VAL · local mock E35 remains MHARD-16