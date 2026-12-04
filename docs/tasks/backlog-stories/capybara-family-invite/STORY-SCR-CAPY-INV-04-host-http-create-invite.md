# STORY-SCR-CAPY-INV-04 — Host HTTP createInvite (G3)

## Meta
- **Key:** `STORY-SCR-CAPY-INV-04-host-http-create-invite`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (P3+P6 2026-11-25T15:14:24Z) → [pipeline](../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-04-host-http-create-invite/) · pkg-000086 · gate PASS · OPEN=0 · npm test 513
- **Parent REQ:** [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) AC-M01/M02/M04/M05 · soft [`08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md)
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G3**
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 2
- **Depends:** INV-01…03 Done (core) · AUTH-05 / bootstrapped family · EDGE identity session Present
- **Drafted:** `2026-11-25T13:44:45Z`

## Scope (requirements only)
- Authenticated founder/parent can create an open Invite over the **family host HTTP** surface (Bearer dual-auth), for a known wallet `to` + frozen `role` (`child` \| `parent`) + family.
- Same product gates as core: only parent; bootstrapped family; address-first; DualAuth before RoleGate `family.members_settings`.
- Invite runtime must be available on the live host process (not modules-only).
- Operator can invite Tristan/Bastian addresses from env without CLI ungated `addMembership`.

## Out of scope
- Opaque invite token · new RoleGate id `family.invite_member` · verify→accept (INV-05) · Sign UI (WPROOF-07) · persistence across redeploy (EDGE-08) · implement/route invent in this draft text

## Verified current state
- Core `createInvite` Present; host HTTP invite **Absent**; InviteStore **not** on host runtime (gap G3).

## Acceptance Criteria
- [x] AC-G3-01: Parent with valid Bearer can create open Invite for `to` + `role` on host HTTP
- [x] AC-G3-02: Non-parent / unauthenticated / non-bootstrapped family → deny (AC-M01/M05)
- [x] AC-G3-03: Co-parent invite `role=parent` same path (AC-M04)
- [x] AC-G3-04: Invite visible for later accept by `to` address (feeds INV-05)
- [x] AC-G3-05: Docs/unit alone ≠ claim family onboarding Done

## Technical solution

Compose InviteStore into host auth runtime and expose createInvite over identity HTTP (Bearer parent) — wire **core** `createInvite` (DualAuth → `family.members_settings`, bootstrapped family); no reimplement gates; no opaque token. Namespace under host compose TBD at implement (arch-08: extend `host/` composition). Cite: [`../../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md`](../../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md) · [`../../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md`](../../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Mount InviteStore on host runtime | InviteStore available on live host auth runtime (compose). **As-is gap:** not on `createAuthRuntime` |
| t02 | HTTP createInvite surface | Bearer parent can create open Invite (`to` + `role` + family). Namespace TBD implement; contract locked. **Arch:** [`01-components-and-http-surface.md`](../../../architecture/08-identity-http-edge-on-host/01-components-and-http-surface.md) compose |
| t03 | Wire core createInvite | Reuse core gates; no reimplement DualAuth/RoleGate. **Arch:** [`01-invite-and-pending-membership.md`](../../../architecture/05-family-membership-parent-adds-child/01-invite-and-pending-membership.md) · **As-is:** `packages/core/src/invite/createInvite.js` |
| t04 | Fail-closed cases | Non-parent / unauth / non-bootstrapped → deny (AC-M01/M05). **Arch:** [`03-gates-refusals-and-coexistence.md`](../../../architecture/05-family-membership-parent-adds-child/03-gates-refusals-and-coexistence.md) |
| t05 | Unit/host harness | AC-M01/M02/M04/M05: parent create; co-parent `role=parent`; empty `to`; non-bootstrapped deny |

## Validation Gate
- [x] G3 closed when host createInvite usable for scenario Step 2 · no invent token DDL · t01–t05 Present

## Handoff
Unlocks INV-05 accept path and INV-06 Miguel after kids.
