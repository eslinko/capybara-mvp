# Story acceptance gate — STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys

- **Story:** FromEnv maps USER-MANUAL CAPYBARA_DEBT_* sanction/fine/operation keys Soft≠Live
- **Package:** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys.yaml`
- **Result:** **PASS** Soft≠Live (unit) · **≠** lifecycle DONE · **≠** Live Pass · **≠** REQ-21 Accept
- **Date:** 2026-12-21
- **Verified:** `2026-12-21T13:03:57Z` (mocha `soa22-fromenv-debt-keys-soft.test.js` **9/9**)
- **Skill:** javascript-pro
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`
- **Lock:** MHARD-12/13 **BLOCKED** unchanged · command-only `_transportEnv === null` preserved

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| IsolatedEnv `CAPYBARA_DEBT_SANCTION_TYPE=gadget` → `command.sanctionType` | PASS | unit t01/t03 · `debtLedgerCommandFromEnv` |
| IsolatedEnv DEBT fine/sanction/operation ids fill command | PASS | unit maps fine/sanction/operationId |
| `reconcile` with harvested `operationId` ≠ false required solely from null `_transportEnv` | PASS | `runDebtLedgerMutateFromCommand` command-only idempotent reconcile |
| `_transportEnv` null on command-only path | PASS | ctor L74–76 unchanged · mutate via FromEnv→command |
| Legacy `CAPYBARA_SANCTION_TYPE` callers unchanged | PASS | fallback unit · env-ctor `debt-repay.test.js` path intact |

## Commands (live verification)

```bash
cd capybara && npx mocha tests/unit/soa22-fromenv-debt-keys-soft.test.js
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```