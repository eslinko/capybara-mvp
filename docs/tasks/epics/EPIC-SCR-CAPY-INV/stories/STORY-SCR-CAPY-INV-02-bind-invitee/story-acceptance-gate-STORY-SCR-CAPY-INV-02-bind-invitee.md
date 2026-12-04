# Story acceptance gate — STORY-SCR-CAPY-INV-02-bind-invitee

- **Story:** Bind invitee via dual-auth → membership
- **Package:** `pkg-000059-20261120-capy-inv-02-bind-invitee.yaml`
- **Result:** PASS
- **Date:** 2026-11-20T11:43:26Z

`packages/core/src/invite/` — findOpenInviteByTo, bindInviteeAndAccept (AUTH bind reuse), assertInviteeNoFamilyCaps (AC-M06). Tests: `tests/unit/invite-bind-invitee.test.js`. `cd capybara && npm test` → **388 passing**. Host-agnostic modules only. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unit: dual-auth on Invite.`to` → Membership with Invite.role (AC-M03) | PASS |
| Unit: before accept, invitee cannot pass family capability path (AC-M06) | PASS |
| Unit: lookup finds Invite by `to` address | PASS |
| Unit: after accept, ActorContext `userId` when Present; role from membership | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
