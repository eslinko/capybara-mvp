# Story acceptance gate — STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy

- **Story:** Membership + invite survive host redeploy (G8)
- **Package:** `pkg-000090-20261125-capy-edge-08-membership-invite-survive-redeploy.yaml`
- **Result:** PASS
- **Date:** 2026-11-25T15:45:13Z
- **Disposition:** **Residual continued** (durability Absent) — Validation Gate: explicit continued Residual · no invent Phase 3 DDL Done

MembershipStore + InviteStore remain in-memory (`createAuthRuntime`). Sessions/SignToken TTL carve-out documented. Scenario + IDENTITY + [`MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`](../../../../../manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md) Residual-label mid-run redeploy; forbid invent multi-step Pass. Post-redeploy verify criterion documented for future Present — not exercised this wave. `npm test` **531** · EDGE-08 harness **4/4**. OPEN TASKED=0.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G8-01: After host redeploy, previously created family memberships remain resolvable for DualAuth/RoleGate | **RESIDUAL** (Absent) | in-memory MembershipStore · residual manual §2 |
| AC-G8-02: Open invites remain accept-able after redeploy until accepted/expired per product rules | **RESIDUAL** (Absent) | in-memory InviteStore · residual manual §2 |
| AC-G8-03: If durability Absent, scenario/manual must Residual-label and forbid invent live multi-step Pass | PASS | MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL · IDENTITY §4 · scenario Non-claims |
| AC-G8-04: npm test / docs alone ≠ durability Done | PASS | residual honesty · harness · no DDL invent |

## OPEN

0 (TASKED) · durability Present = Residual continued (not invent Done)

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
