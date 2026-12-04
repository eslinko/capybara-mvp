# Target technical architecture — Family membership: parent adds child

**UTC:** 2026-11-20T10:25:55Z  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `05-family-membership-parent-adds-child`  
**Mode:** system package (this overview + siblings)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) | Functional REQ (invite, pending, co-parent, AC-M01…M07) |
| Story scope | **none** (0 STORY files in this run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-05-family-membership-parent-adds-child-2026-11-20.md`](../../analysis/zeya888.target-tech-arch-interview-05-family-membership-parent-adds-child-2026-11-20.md) |
| Sibling arch | [`../03-family-roles-and-capability-matrix/00-overview.md`](../03-family-roles-and-capability-matrix/00-overview.md) · [`../04-dual-auth-wallet-supabase-user/00-overview.md`](../04-dual-auth-wallet-supabase-user/00-overview.md) |
| Sibling REQ (pointers) | [`03-…`](../../requirements/03-family-roles-and-capability-matrix.md) · [`04-…`](../../requirements/04-dual-auth-wallet-supabase-user.md) · [`06-…`](../../requirements/06-role-scoped-capability-catalog.md) |
| As-is | [`../../../packages/core/src/membership/`](../../../packages/core/src/membership/) · [`../../../packages/core/src/auth/`](../../../packages/core/src/auth/) · [`../../../packages/core/src/roleGate/`](../../../packages/core/src/roleGate/) |

**Split:** REQ-05 stays product-facing (who invites whom). This package is **how** invite → pending membership → invitee dual-auth bind sit on ROLE/AUTH seams — not NEW STORY/pkg/code.

**Functional vs tech:** §2–§3 / AC-M* = product; Invite module + pending status + bind hook = tech (interview).

## Target technical architecture of the focus

**Modules + tests first** (same delivery shape as AUTH). Family host (arch-04) consumes when Present. Packaging for this focus: **N/A** (reuse arch-04 host packaging).

```mermaid
flowchart TD
  parent[Parent_DualAuth_RoleGate]
  invite[createInvite]
  pending[Membership_pending]
  wallet[Invitee_wallet]
  auth[AUTH_challenge_bind]
  active[Membership_active]
  caps[Family_capabilities]
  parent --> invite
  invite --> pending
  pending -->|no_family_caps| caps
  wallet -->|sign| auth
  auth -->|bind_userId| active
  active -->|DualAuth_RoleGate| caps
```

| Module (logical) | Responsibility |
|------------------|----------------|
| Invite / createInvite | Parent-only; address-first; role `child`\|`parent`; family; `invited_by` |
| Pending membership | Same Membership entity with `status=pending`; no family capabilities (AC-M06) |
| Bind hook | Reuse AUTH challenge → bind → set `userId`, `status=active` (AC-M03) |
| Gates | DualAuthGate + RoleGate for parent create; post-bootstrap only (`markBootstrapped`) |
| Co-parent | Same address-first pattern as child (AC-M04) |

Siblings: [01-invite-and-pending-membership.md](./01-invite-and-pending-membership.md) · [02-bind-invitee-via-dual-auth.md](./02-bind-invitee-via-dual-auth.md) · [03-gates-refusals-and-coexistence.md](./03-gates-refusals-and-coexistence.md)

## Ownership / contracts (decided)

| Contract | Rule |
|----------|------|
| Who invites | Only `parent` in that family (AC-M01) |
| Payload | `address` + `role` + family (+ optional display name) |
| Address-first | Wallet address exists before invite (AC-M02) |
| After bootstrap | New members only via invite (AC-M05); no repeat bootstrap |
| Role | Frozen on invite; no change-role (AC-M07 / REQ-03) |
| Soft-disable / hard delete | Out of this focus (REQ §2 / §4) |
| Persistence beyond memory | **Unknown** (open U1) |

| Artifact class | Owner |
|----------------|-------|
| Source | Git |
| Pending/active membership (when persisted) | External store / Supabase later — Unknown DDL |
| Auth bind / session | AUTH modules + Supabase Auth (arch-04) |
| Secrets | Env on host — not Git |

## Runtime / packaging / verify / env / deploy-residual

- **Runtime:** host-agnostic invite modules beside `membership/` / `auth/`; production entry = family host from arch-04.  
- **Packaging:** **N/A** for this focus («Git ownership ≠ image packaging» does not apply here; host pack = arch-04).  
- **Verify (target):** unit — parent-only create; pending deny caps; bind activates; co-parent path; address conflict; second bootstrap still refuse.  
- **Env:** reuse AUTH fail-closed classes; no new invent env names.  
- **Residual:** live MetaMask invitee proof on Railway = residual; module unit ≠ live Done.

## Coexistence with as-is

- `addMembership` today creates **active-style** membership without `status` / `invited_by` ([`MembershipStore.js:147-188`](../../../packages/core/src/membership/MembershipStore.js)).  
- AUTH bind primitives Present ([`packages/core/src/auth/`](../../../packages/core/src/auth/)); invite lifecycle **Absent**.  
- Parent gate closest Present capability: `family.members_settings` ([`capabilities.js`](../../../packages/core/src/roleGate/capabilities.js)); REQ-06 id `family.invite_member` still Absent as RoleGate id.  
- Bootstrap: `markBootstrapped` / `isBootstrapped` Present on MembershipStore.

## Seams (pointers only)

- REQ-04 / arch-04: invitee dual-auth.  
- REQ-06: child/parent capability catalog after active bind — not invite invent.  
- REQ-03: equal parents after co-parent bind; role immutability.

## Open questions

- U1: Persist pending beyond in-memory (Supabase DDL).  
- U2: Add RoleGate id `family.invite_member` vs keep `family.members_settings` as create-invite gate.  
- U3: Opaque invite id vs lookup pending only by `address`+`familyId` (prefer minimal address+family).  
- U4: Soft-disable member — later / OOS.

## Explicit Not in this doc

NEW STORY keys · NEW pkg · P3 · product code · invent invite-token DDL · REQ-06 catalog rewrite · hard delete · address rebind · soft-disable implement · Railway YAML.
