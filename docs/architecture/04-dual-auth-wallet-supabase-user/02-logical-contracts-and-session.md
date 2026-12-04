# 02 — Logical contracts and session

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** 2026-11-20T07:29:49Z

## Logical entities (no invented DDL)

| Entity | Meaning | Source |
|--------|---------|--------|
| `AuthChallenge` | One-time nonce bound to address + expiry class | REQ §2 Level 1 |
| `AddressProof` | Verified signature over challenge | REQ §2; AC-A02 |
| `SupabaseUserLink` | Supabase user id linked after valid proof | REQ §1–2 |
| `Session` | Server session/token until logout or expiry | AC-A04 |
| `Membership` | `familyId`, `role`, `address`, optional `userId` | ROLE + REQ §2 |
| `ActorContext` | Call-time actor; copies `userId` if Present | [`actorContext.js:39-42`](../../../packages/core/src/membership/actorContext.js) |

Persistence format for Membership beyond in-memory store: **Unknown** ([`MembershipStore.js:6-8`](../../../packages/core/src/membership/MembershipStore.js)).

## Session rules

- Session proves dual-auth completion for family capabilities on the host.  
- Logout or expiry ends access until new dual-auth (AC-A04).  
- Transport (cookie vs bearer): **Unknown** (open U3) — do not invent.  
- Role is **not** authoritative from session claims alone; RoleGate reads membership role (AC-A03).

## Fail-closed

Missing Supabase bind / session secret / challenge config → refuse dual-auth and family capabilities (see sibling 04). Soft anonymous family access is out of contract.
