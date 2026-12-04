# Target technical architecture — Dual auth: wallet → Supabase user

**UTC:** 2026-11-20T07:29:49Z  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `04-dual-auth-wallet-supabase-user`  
**Mode:** system package (this overview + siblings)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) | Functional REQ (dual-auth levels, gate, session, bootstrap, AC-A01…A07) |
| Story scope | **none** (0 STORY files in this run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-04-dual-auth-wallet-supabase-user-2026-11-20.md`](../../analysis/zeya888.target-tech-arch-interview-04-dual-auth-wallet-supabase-user-2026-11-20.md) |
| Sibling arch (roles) | [`../03-family-roles-and-capability-matrix/00-overview.md`](../03-family-roles-and-capability-matrix/00-overview.md) |
| Sibling REQ (pointers only) | [`03-…`](../../requirements/03-family-roles-and-capability-matrix.md) · [`05-…`](../../requirements/05-family-membership-parent-adds-child.md) · [`06-…`](../../requirements/06-role-scoped-capability-catalog.md) |
| As-is seams (ROLE) | [`../../../packages/core/src/membership/`](../../../packages/core/src/membership/) · [`../../../packages/core/src/roleGate/`](../../../packages/core/src/roleGate/) |

**Split:** REQ-04 stays product-facing (who must prove address + bind user). This package is **how** challenge → verify → Supabase user → session → dual-auth gate sit beside existing RoleGate — not NEW STORY/pkg/code.

**Functional vs tech:** §1–§3 / AC-A* = product; Auth edge, DualAuthGate, host packaging = tech (interview).

## Target technical architecture of the focus

**Host-primary hybrid:** wallet UI + family API on the per-family host; `packages/core` in-process behind the host. Dual-auth gate runs **before** RoleGate. CLI/ROLE adapter remains operator/dev coexistence (AC-A01 product gate on host; CLI dual-auth residual).

```mermaid
flowchart TD
  wallet[Noncustodial_wallet]
  edge[Auth_edge_challenge_verify]
  supabase[Supabase_user_session]
  gate[DualAuthGate]
  actor[ActorContext]
  roleGate[RoleGate]
  actions[Core_actions]
  membership[Membership_userId]
  wallet -->|sign_challenge| edge
  edge -->|valid_proof| supabase
  supabase -->|session| gate
  membership --> actor
  gate -->|authed| actor
  actor --> roleGate
  roleGate -->|allow| actions
```

| Module (logical) | Responsibility |
|------------------|----------------|
| Auth edge | Issue challenge; verify SIWE-class signature; never trust client «I am parent» |
| Supabase bind | After valid proof — create/link Supabase user; server session until logout/expiry (AC-A04) |
| DualAuthGate | No completed dual-auth → deny family capability (AC-A01); **not** RoleGate |
| Membership bind | Set/read `membership.userId`; role stays on membership (AC-A03) |
| Bootstrap | Signed pool address + signed first parent address → founder parent membership + pool identity (AC-A05/A06) |
| RoleGate / Actions | Existing ROLE path after dual-auth allow |

Siblings: [01-trust-boundaries-and-components.md](./01-trust-boundaries-and-components.md) · [02-logical-contracts-and-session.md](./02-logical-contracts-and-session.md) · [03-bootstrap-pool-and-founder.md](./03-bootstrap-pool-and-founder.md) · [04-runtime-packaging-verify-env.md](./04-runtime-packaging-verify-env.md)

## Ownership / contracts (decided)

| Artifact class | Owner |
|----------------|-------|
| Source / config templates | Git |
| Supabase users / sessions / membership persistence (when Present) | External Supabase |
| Per-family runtime | Railway (family instance) |
| Secrets (Supabase keys, session secret, challenge config) | Env on host — **not** Git |
| Login private keys | Never server/app/GPT custody (non-custodial wallet) |

| Contract | Rule |
|----------|------|
| Level 1 | Challenge + address signature (MetaMask / SIWE class) |
| Level 2 | Valid proof → create/link Supabase user + server session |
| Role | On membership (and invite later); not JWT-as-role, not GPT prompt |
| Gate | DualAuthGate before RoleGate on product host |
| Login ≠ money | Login signature ≠ on-chain money signature (custody later) |
| Deploy | One application deploy **per family** |
| Address rebind | Out of Phase 0 (AC-A07) |

## Runtime / packaging / verify / env / deploy-residual

See [04-runtime-packaging-verify-env.md](./04-runtime-packaging-verify-env.md). Packaging theme pack **applied** (Git ownership ≠ image packaging).

## Coexistence with as-is

- `MembershipStore` in-memory; optional `userId`; persistence Unknown → this REQ ([`MembershipStore.js:6-8`](../../../packages/core/src/membership/MembershipStore.js), [`:118-120`](../../../packages/core/src/membership/MembershipStore.js)).  
- `buildActorContext` copies `userId` when Present ([`actorContext.js:39-42`](../../../packages/core/src/membership/actorContext.js)).  
- RoleGate enforces **role**, not dual-auth ([`roleGate/`](../../../packages/core/src/roleGate/)).  
- **Absent:** SIWE/MetaMask challenge, Supabase session, DualAuthGate, Railway family host, HTTP auth routes.

## Seams (pointers only)

- REQ-05 invitee first dual-auth uses the same Auth edge + bind (no invite invent here).  
- REQ-06 capability ids are RoleGate input after dual-auth — not auth themselves.  
- Arch-03 RoleGate / ActorContext remain in-process after this gate.

## Open questions

- U1: Exact env var names / Supabase project layout.  
- U2: Supabase Auth provider vs custom user rows + RLS (bind required; mechanism Unknown).  
- U3: Session transport (httpOnly cookie vs bearer) — MVP only «until logout/expiry».  
- U4: When CLI must pass DualAuthGate (today: host-primary; CLI residual).  
- U5: Membership persistence DDL when leaving in-memory store.

## Explicit Not in this doc

NEW STORY keys · NEW pkg · P3 · product code · invite implement (REQ-05) · full capability catalog expand (REQ-06) · custody/money-sign · invented DB column lists · invented deploy YAML · address rebind.
