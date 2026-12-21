# Run summary — STORY-SCR-CAPY-SOA-22 P3 execute Soft≠Live

- **Date:** 2026-12-21
- **Verified:** `2026-12-21T13:03:57Z`
- **Package:** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys.yaml`
- **Wave:** t01–t05 P3 CLOSED · gate PASS (unit) Soft≠Live
- **Lock:** MHARD-12/13 **BLOCKED** unchanged · ≠ Live Pass · ≠ REQ-21 Accept · ≠ lifecycle DONE · §Now REQ-08

## Product

- `packages/core/src/soa/debtLedgerCommand.js` — `envTextDebtFirst`; DEBT_* + legacy fallback; `operationId`; shim `CAPYBARA_DEBT_OPERATION_ID`
- `packages/core/src/soa/debtLedgerOrchestratorService.js` — `reconcile()` reads `command.operationId || transportEnvText(...)`
- `tests/unit/soa22-fromenv-debt-keys-soft.test.js` — **9** passing

## Commands

```bash
cd capybara && npx mocha tests/unit/soa22-fromenv-debt-keys-soft.test.js
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

## Await

OP **P4** VAL · local mock E36/E37/E40 remain for MHARD-16 after DEBT-10