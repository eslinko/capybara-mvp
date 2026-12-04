# Story acceptance gate — STORY-SCR-CAPY-ROLE-02-rolegate-enforcement

- **Story:** Shared RoleGate + resource scope
- **Package:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement.yaml`
- **Result:** PASS
- **Date:** 2026-11-19T22:01:01Z

`packages/core/src/roleGate/` provides REQ-03 section-3 capability table, fail-closed `decide`, scope check via ROLE-01 `allowedResourceSet`, role-mutation deny, and `runWithRoleGate`. Thin harness: `CapybaraActionsManager.action6DebtLedgerGated`. Tests: `tests/unit/role-gate-enforcement.test.js`. `cd capybara && npm test` → **328 passing**. Full REQ-06 / ROLE-03/04 OOS. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: parent vs child allow/deny for representative section-3 rows (AC-R03/R09) | PASS |
| Unit: child + foreign resource id → deny (AC-R04) | PASS |
| Unit: missing ActorContext → deny | PASS |
| At least one action path invoked only after allow (thin harness) | PASS |

## Commands (live verification 2026-11-19T22:01:01Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
