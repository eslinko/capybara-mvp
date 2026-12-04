# EPIC-SCR-CAPY-INV — Family invite: parent adds child / co-parent

> **Parent REQ:** [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md)  
> **Architecture:** [`../../architecture/05-family-membership-parent-adds-child/00-overview.md`](../../architecture/05-family-membership-parent-adds-child/00-overview.md)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 0  
> **Materialized:** `2026-11-20T11:15:53Z`

## Goal

First-class **Invite** entity (`from` / `to` addresses, frozen `role`, `familyId`) → parent `createInvite` → invitee AUTH bind by `to` → active **Membership** with invite role. Co-parent = same address-first pattern. Modules + unit tests first.

## Stories

INV-01…06 Done (G3 createInvite · G4 verify accept · G6 Miguel env) — see package INDEX.  
INV-07 Todo — API/test family cast completion (REQ-11 G-POC-05).

Host onboarding: INV-04/05/06 Done (unit/docs) · live Miguel Pass Residual · gap [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md).

## Operator decisions (locked)

| Topic | Decision |
|-------|----------|
| Model | Invite entity (not only pending flag as sole model) |
| Fields | `from`, `to` (addresses), `role` frozen, `familyId` |
| Lookup | By `to` address (+ family when needed) |
| Parent gate | RoleGate `family.members_settings` (no new `family.invite_member` id now) |
| Delivery | Modules + tests first |

## Out of epic

Soft-disable · hard delete · REQ-06 catalog expand · address rebind · invent invite-token DDL · Railway YAML · dual-auth reimplement (AUTH Done).
