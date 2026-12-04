# Story acceptance gate — STORY-SCR-CAPY-ROLE-01-membership-actor-context

- **Story:** Membership + ActorContext domain
- **Package:** `pkg-000050-20261119-capy-role-01-membership-actor-context.yaml`
- **Result:** PASS
- **Date:** 2026-11-19T21:50:19Z

`packages/core/src/membership/` provides in-memory Family/Membership store, role invariants, ActorContext builder, and allowed-resource helper (no RoleGate). `tests/unit/membership-actor-context.test.js` covers AC-R01/R02/R06/R07/R08. `cd capybara && npm test` → **316 passing**. WalletRegistry names unchanged. Epic goals stay unchecked. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: только роли parent\|child (AC-R01) | PASS |
| Unit: ≥2 parent + ≥2 child без hardcoded display names in model (AC-R02) | PASS |
| Unit: один user — несколько Memberships (AC-R06) | PASS |
| Unit: один address не может получить разные roles (AC-R07) | PASS |
| Unit: нет API/capability смены role (AC-R08) | PASS |

## Commands (live verification 2026-11-19T21:50:19Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
