# Story acceptance gate — STORY-SCR-CAPY-AUTH-03-dual-auth-gate

- **Story:** DualAuthGate before RoleGate
- **Package:** `pkg-000056-20261120-capy-auth-03-dual-auth-gate.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T08:58:39Z

`packages/core/src/auth/` — dualAuthGate / decideDualAuth, resolveMembershipForSession + MembershipStore.bindUserId/listMembershipsByAddress, runWithDualAuthThenRoleGate (DualAuth → RoleGate), CLI residual JSDoc. capabilities.js untouched. Tests: `tests/unit/auth-dual-auth-gate.test.js`. `cd capybara && npm test` → **364 passing**. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Family capability without dual-auth → rejected (AC-A01) on gated entry under test | PASS |
| Allowed path uses membership role for RoleGate, not client role claim (AC-A03) | PASS |
| Authed userId on ActorContext when membership.userId Present | PASS |
| RoleGate remains separate (no dual-auth logic inside capability allow table) | PASS |
| Bearer absence / invalid bearer → deny | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
