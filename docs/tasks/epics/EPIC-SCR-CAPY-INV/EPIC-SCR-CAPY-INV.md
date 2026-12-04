# EPIC-SCR-CAPY-INV — Family invite: parent adds child / co-parent

> **Профиль:** family-invite · **Префикс story:** `STORY-SCR-CAPY-INV-01..07`  
> **Backlog source:** [EPIC-SCR-CAPY-INV.md](../../backlog-stories/capybara-family-invite/EPIC-SCR-CAPY-INV.md)  
> **Parent REQ:** [`../../../requirements/05-family-membership-parent-adds-child.md`](../../../requirements/05-family-membership-parent-adds-child.md) · soft [`../../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../../requirements/11-sign-poc-debug-and-family-api-path.md)  
> **Architecture:** [`../../../architecture/05-family-membership-parent-adds-child/00-overview.md`](../../../architecture/05-family-membership-parent-adds-child/00-overview.md)  
> **Active pkg (INV-07 P3 Done 2026-11-26T10:55:24Z):** `pkg-000094-20261126-capy-inv-07-api-test-family-cast-completion`

## Зачем

First-class **Invite** entity (`from` / `to` addresses, frozen `role`, `familyId`) → parent `createInvite` → invitee AUTH bind by `to` → active **Membership** with invite role. Modules + unit tests first; host HTTP createInvite (G3); host Sign/verify accept (G4); co-parent Miguel env + scenario (G6).

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [INV-01 — Invite entity + createInvite](stories/STORY-SCR-CAPY-INV-01-create-invite/STORY-SCR-CAPY-INV-01-create-invite.md) | soft ROLE+AUTH | pipeline | 🟢 Done (pkg-000058 · P3 2026-11-20T11:36:57Z) |
| 02 | [INV-02 — Bind invitee via dual-auth → membership](stories/STORY-SCR-CAPY-INV-02-bind-invitee/STORY-SCR-CAPY-INV-02-bind-invitee.md) | INV-01 | pipeline | 🟢 Done (pkg-000059-20261120-capy-inv-02-bind-invitee · P3 2026-11-20T11:43:26Z) |
| 03 | [INV-03 — Gates and refusals](stories/STORY-SCR-CAPY-INV-03-gates-refusals/STORY-SCR-CAPY-INV-03-gates-refusals.md) | INV-01 | pipeline | 🟢 Done (pkg-000060-20261120-capy-inv-03-gates-refusals · P3 2026-11-20T11:49:40Z) |
| 04 | [INV-04 — Host HTTP createInvite](stories/STORY-SCR-CAPY-INV-04-host-http-create-invite/STORY-SCR-CAPY-INV-04-host-http-create-invite.md) | INV-01…03 · AUTH bootstrap · EDGE | pipeline | 🟢 Done (pkg-000086 · P3 2026-11-25T15:09:37Z · OPEN=0 · npm test 513) |
| 05 | [INV-05 — Host Sign/verify accepts invite](stories/STORY-SCR-CAPY-INV-05-host-verify-bind-invite/STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md) | INV-04 · INV-02 · soft WPROOF-07 | pipeline | 🟢 Done (pkg-000088 · P3 2026-11-25T15:32:18Z · OPEN=0 · npm test 524) |
| 06 | [INV-06 — Co-parent Miguel env + scenario](stories/STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario/STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md) | INV-04 · INV-05 | pipeline | 🟢 Done (pkg-000089 · P3 2026-11-25T15:39:12Z · OPEN=0 · npm test 527) |
| 07 | [INV-07 — API/test family cast completion](stories/STORY-SCR-CAPY-INV-07-api-test-family-cast-completion/STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md) | WPROOF-09 · INV-04/05 | pipeline | 🟢 Done (pkg-000094 · P3 2026-11-26T10:55:24Z · OPEN=0 · npm test 551) |

## Epic Goal

- [x] Invite entity + createInvite (modules + tests)
- [x] Bind invitee → membership
- [x] Gates and refusals
- [x] Host HTTP createInvite (G3 / INV-04)
- [x] Host Sign/verify accepts invite → membership+role (G4 / INV-05)
- [x] Co-parent Miguel env + scenario (G6 / INV-06)
- [x] API/test family cast completion (REQ-11 / INV-07)

## Operator locks

Invite entity · fields `from`,`to`,`role` frozen,`familyId` · lookup by `to` · gate `family.members_settings` · modules+tests first · host compose InviteStore + wire core `createInvite` · verify → `bindInviteeAndAccept` · co-parent same path `role=parent` after kids · no opaque token · no second bootstrap.

## Out of epic

Soft-disable · hard delete · REQ-06 catalog · address rebind · invent invite-token DDL · Railway YAML · dual-auth reimplement (AUTH Done).

## Порядок

01 → (02 ∥ 03) → 04 (G3) → 05 (G4) → 06 (G6) → 07 (G-POC-05).
