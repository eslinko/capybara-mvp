# 01 — Invite and pending membership

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** 2026-11-20T10:25:55Z

## createInvite (logical)

**Preconditions:** caller DualAuth completed; membership role=`parent` in target family; family bootstrapped (AC-M05).

**Input (logical, no invent DDL):** `familyId`, `address`, `role` (`child`\|`parent`), optional display name, `invited_by` = parent membership id.

**Effect:** Membership row with `status=pending`, role and address fixed; address↔role global invariant (REQ-03 / FR-M03).

**Co-parent:** same path with `role=parent` (AC-M04).

## Pending vs active

| Status | Family capabilities | Dual-auth |
|--------|---------------------|-----------|
| `pending` | Denied (AC-M06) | Not completed / not bound |
| `active` | Per RoleGate + catalog | Bound `userId` Present |

Do **not** use today's `addMembership` as “invite done” without pending (would conflict AC-M06).

## Parent capability gate

Closest Present RoleGate id: `family.members_settings` (parent true, child false). Catalog id `family.invite_member` Absent — open U2.
