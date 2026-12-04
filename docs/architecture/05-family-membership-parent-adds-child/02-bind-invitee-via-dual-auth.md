# 02 — Bind invitee via dual-auth

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** 2026-11-20T10:25:55Z

## Flow (FR-M01 steps 3–4)

1. Invitee signs AUTH challenge with the **invited address** (REQ-04 modules).  
2. `bindAddressToAuthUser` / Supabase Auth path (memory double in unit; live residual).  
3. Resolve **pending** membership by address (+ family when disambiguating).  
4. Set `userId`, `status=active`; role **from invite/membership**, not client claim (AC-M03, AC-M07).  
5. Bearer session + DualAuthGate → RoleGate for subsequent family capabilities.

## AC hooks

| AC | Arch rule |
|----|-----------|
| AC-M03 | First dual-auth on invited address activates membership with invite role |
| AC-M06 | Pending never receives family capability allow |
| AC-M02 | Address required on invite before this flow |

## Non-goals

Re-implement SIWE/bearer (arch-04). Invent invite email magic link.
