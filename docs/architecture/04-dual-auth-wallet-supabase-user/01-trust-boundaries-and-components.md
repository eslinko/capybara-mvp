# 01 — Trust boundaries and components

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** 2026-11-20T07:29:49Z

## Trust boundaries

| Boundary | Must verify | Must not trust |
|----------|-------------|----------------|
| Wallet → Auth edge | Address owns signature over challenge | Client-claimed role or userId |
| Auth edge → Supabase | Valid proof before create/link user | Unsigned address as authenticated |
| Host → DualAuthGate | Session proves completed dual-auth | Presence of RoleGate allow alone |
| DualAuthGate → RoleGate | Authed actor + membership | JWT text as role source |
| RoleGate → Action | Capability + resource scope (arch-03) | UI skin / GPT prompt |

## Component placement (decided F2-A)

- **Auth edge (host):** challenge issue, SIWE-class verify, Supabase bind, session issue/revoke.  
- **DualAuthGate (host, before core family path):** AC-A01.  
- **Core:** Membership / ActorContext / RoleGate / actions — as ROLE; consume `userId` when Present; do not embed MetaMask SDK as the only gate.  
- **CLI:** coexistence residual; product AC-A01 claimed on host path.

## Flow (login)

1. Client requests challenge for address.  
2. User signs in non-custodial wallet.  
3. Edge verifies signature.  
4. Create/link Supabase user; issue server session (AC-A02, AC-A04).  
5. Resolve membership(s); copy `userId` into ActorContext when Present.  
6. Family capability calls: DualAuthGate → RoleGate → action (AC-A01, AC-A03).

## Explicit non-goals

Invite token lifecycle · capability catalog · money-sign custody · inventing HTTP path strings beyond «auth edge on family host».
