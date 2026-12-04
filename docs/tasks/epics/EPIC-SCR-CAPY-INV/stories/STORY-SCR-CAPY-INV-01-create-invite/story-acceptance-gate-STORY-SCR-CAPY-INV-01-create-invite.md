# Story acceptance gate — STORY-SCR-CAPY-INV-01-create-invite

- **Story:** Invite entity + createInvite
- **Package:** `pkg-000058-20261120-capy-inv-01-create-invite.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T11:36:57Z

`packages/core/src/invite/` — InviteStore, createInvite (DualAuthGate → RoleGate `family.members_settings` → bootstrapped + conflict checks). Tests: `tests/unit/invite-create-invite.test.js`. `cd capybara && npm test` → **381 passing**. Host-agnostic modules only. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: parent createInvite → Invite with `from`,`to`,`role`,`familyId` (AC-M01/M02) | PASS |
| Unit: `to` address required; empty → reject (AC-M02) | PASS |
| Unit: co-parent invite `role=parent` same path (AC-M04) | PASS |
| Unit: non-bootstrapped family → deny (AC-M05) | PASS |
| Unit: Invite `role` immutable after create (AC-M07) | PASS |
| Unit: create gated by DualAuth + `family.members_settings` for parent | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
