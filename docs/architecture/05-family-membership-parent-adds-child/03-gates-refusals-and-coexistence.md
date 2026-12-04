# 03 — Gates, refusals, coexistence

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** 2026-11-20T10:25:55Z

## Refusals (FR-M03 / AC)

| Case | Result |
|------|--------|
| Non-parent createInvite | Deny (AC-M01) |
| Family not bootstrapped / invite before founder path | Deny (AC-M05) |
| Address role conflict (global 1:1) | Deny |
| Repeat bootstrap on live family | Deny (AUTH bootstrap; not invite) |
| Pending membership family capability | Deny (AC-M06) |
| Role mutation | Deny (AC-M07) |

## Coexistence

| As-is | Target |
|-------|--------|
| `addMembership` without status | Extend / wrap with pending→active lifecycle |
| AUTH Present, invite Absent | Invite module consumes AUTH; does not fork bind |
| CLI DualAuth residual | Invite product path = modules/host under test; CLI not claim invite Done |
| Soft-disable / hard delete | OOS |

## Verify surfaces

Unit: parent-only; pending deny; bind activate; co-parent; address conflict. Live wallet on Railway = residual.
