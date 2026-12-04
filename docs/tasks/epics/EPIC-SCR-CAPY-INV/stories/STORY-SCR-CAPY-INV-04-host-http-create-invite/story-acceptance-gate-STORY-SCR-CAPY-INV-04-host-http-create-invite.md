# Story acceptance gate — STORY-SCR-CAPY-INV-04-host-http-create-invite

- **Story:** Host HTTP createInvite (G3)
- **Package:** `pkg-000086-20261125-capy-inv-04-host-http-create-invite.yaml`
- **Result:** PASS
- **Date:** 2026-11-25T15:09:37Z

InviteStore mounted on `createAuthRuntime`. `POST /auth/invite` wires core `createInvite` (DualAuth → `family.members_settings`). Fail-closed unauth/non-parent/non-bootstrapped/empty `to`. Open invite findable by `to` (`findOpenInviteByTo`). No opaque token. `npm test` **513** passing (P6 re-verify 2026-11-25T15:14:24Z · G-INV-04-START-HONESTY-REGEX closed). AC-G3-05 honesty: unit ≠ family onboarding Done. OPEN=0 · OPEN TASKED=empty.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G3-01: Parent with valid Bearer can create open Invite for `to` + `role` on host HTTP | PASS | `host/inviteHttp.js` · host-invite-http-create.test.js |
| AC-G3-02: Non-parent / unauthenticated / non-bootstrapped family → deny (AC-M01/M05) | PASS | fail-closed cases in harness |
| AC-G3-03: Co-parent invite `role=parent` same path (AC-M04) | PASS | harness co-parent case |
| AC-G3-04: Invite visible for later accept by `to` address (feeds INV-05) | PASS | `findOpenInviteByTo` + `openForToId` |
| AC-G3-05: Docs/unit alone ≠ claim family onboarding Done | PASS | gate/run-summary/scenario non-claim |

## OPEN

0

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
