# STORY-SCR-CAPY-INV-04 — Host HTTP createInvite (G3)

## Meta
- **Key:** `STORY-SCR-CAPY-INV-04-host-http-create-invite`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (pkg-000086-20261125-capy-inv-04-host-http-create-invite · P3 2026-11-25T15:09:37Z)
- **Parent REQ:** [`../../../../../requirements/05-family-membership-parent-adds-child.md`](../../../../../requirements/05-family-membership-parent-adds-child.md) AC-M01/M02/M04/M05 · soft [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md)
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G3**
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 2
- **Depends:** INV-01…03 Done (core) · AUTH-05 / bootstrapped family · EDGE identity session Present
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-04-host-http-create-invite.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-04-host-http-create-invite.md`
- **Package:** `pkg-000086-20261125-capy-inv-04-host-http-create-invite`
- **Scaffolded:** `2026-11-25T15:05:20Z`
- **P3 closed:** `2026-11-25T15:09:37Z`
- **OPEN:** 0 (P6 closed `G-INV-04-START-HONESTY-REGEX` · t06 · npm test 513)
- **Lock:** wire core `createInvite` · DualAuth → RoleGate `family.members_settings` · no opaque token · `POST /auth/invite`

## Scope
- Authenticated founder/parent can create an open Invite over the **family host HTTP** surface (Bearer dual-auth), for a known wallet `to` + frozen `role` (`child` \| `parent`) + family.
- Same product gates as core: only parent; bootstrapped family; address-first; DualAuth before RoleGate `family.members_settings`.
- Invite runtime must be available on the live host process (not modules-only).
- Operator can invite Tristan/Bastian addresses from env without CLI ungated `addMembership`.

## Out of scope
- Opaque invite token · new RoleGate id `family.invite_member` · verify→accept (INV-05) · Sign UI (WPROOF-07) · persistence across redeploy (EDGE-08)

## Verified current state (post-P3)
- InviteStore mounted on `createAuthRuntime` — `host/authHttp.js`
- Host `POST /auth/invite` — `host/inviteHttp.js` → core `createInvite`
- Fail-closed: unauth / non-parent / non-bootstrapped / empty `to`
- Unit harness — `tests/unit/host-invite-http-create.test.js`
- `npm test` **513** passing
- AC-G3-05: docs/unit alone ≠ family onboarding Done

## Acceptance Criteria
- [x] AC-G3-01: Parent with valid Bearer can create open Invite for `to` + `role` on host HTTP
- [x] AC-G3-02: Non-parent / unauthenticated / non-bootstrapped family → deny (AC-M01/M05)
- [x] AC-G3-03: Co-parent invite `role=parent` same path (AC-M04)
- [x] AC-G3-04: Invite visible for later accept by `to` address (feeds INV-05)
- [x] AC-G3-05: Docs/unit alone ≠ claim family onboarding Done

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-mount-invite-store-host-runtime | 🟢 Done |
| t02 | task-scr-capybara-t02-http-create-invite-surface | 🟢 Done |
| t03 | task-scr-capybara-t03-wire-core-create-invite | 🟢 Done |
| t04 | task-scr-capybara-t04-fail-closed-cases | 🟢 Done |
| t05 | task-scr-capybara-t05-unit-host-harness | 🟢 Done |
| t06 | task-scr-capybara-t06-start-honesty-regex | 🟢 Done (P6 2026-11-25T15:14:24Z) |

## Validation Gate
- [x] G3 closed when host createInvite usable for scenario Step 2 · no invent token DDL · t01–t05 Present
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-INV-04-host-http-create-invite.md`](./story-acceptance-gate-STORY-SCR-CAPY-INV-04-host-http-create-invite.md) **PASS** · Date 2026-11-25T15:09:37Z · AC-G3 · P6 suite honesty closed · npm test **513**

## Handoff
Unlocks INV-05 accept path and INV-06 Miguel after kids. Live Tristan/Bastian / Phase 2 Done **not** claimed. P6 t06 Done · OPEN TASKED = empty.
