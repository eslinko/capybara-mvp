# STORY-SCR-CAPY-AUTH-01 — Challenge + address proof (SIWE-class)

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-01-challenge-address-proof`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-20T08:45:34Z · pkg-000054 · source retained)
- **Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) §2 Level 1
- **Architecture:** [`../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md`](../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md)
- **Depends:** — (soft: ROLE membership Present)
- **Blocks:** AUTH-02…04
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T08:29:19Z`

## Scope
- Host-agnostic **modules + unit tests** (Railway host = Phase 1 residual).
- `AuthChallenge`: issue one-time challenge bound to address (+ expiry class).
- Verify SIWE-class signature over challenge (non-custodial wallet proof).
- Reject invalid / replayed / expired proofs.
- Login signature ≠ money-sign (document invariant only).

## Out of scope
- Supabase Auth create/link / bearer session (AUTH-02)
- DualAuthGate (AUTH-03); bootstrap (AUTH-04)
- MetaMask UI / ADMIN; invite; custody keys
- Invent HTTP route strings as frozen public API beyond logical Auth edge

## Verified current state
- SIWE / challenge module: **Absent** (REQ §0; ROADMAP Auth Absent)
- Membership `userId` slot Present: [`MembershipStore.js:118-120`](../../../../packages/core/src/membership/MembershipStore.js); ActorContext copy: [`actorContext.js:39-42`](../../../../packages/core/src/membership/actorContext.js)
- RoleGate ≠ dual-auth: [`packages/core/src/roleGate/`](../../../../packages/core/src/roleGate/)

## Acceptance Criteria
- [x] Unit: valid signature over issued challenge → AddressProof accepted (prep AC-A02)
- [x] Unit: wrong signer / bad payload / expired challenge → reject
- [x] Unit: challenge single-use (replay rejected)
- [x] Doc/invariant: login proof ≠ on-chain money signature (REQ §2)

## Точки в коде
- Known seams: membership / roleGate paths above
- Target (logical): `packages/core/src/auth/` — challenge/verify modules (filenames TBD P1.3; name ≠ create until implement)
- Reuse when Present: [`normalizeAddress`](../../../../packages/core/src/membership/normalize.js); `ethers` already in core

## Dependencies
None hard. Soft: ROLE-01…02 Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Challenge store (in-memory) | nonce + address + expiry; single-use consume. **Arch:** [`02-logical-contracts-and-session.md`](../../../architecture/04-dual-auth-wallet-supabase-user/02-logical-contracts-and-session.md) AuthChallenge |
| t02 | `issueChallenge(address)` | Normalize address (reuse membership `normalizeAddress` if Present); persist pending challenge. **Arch:** [`01-trust-boundaries-and-components.md`](../../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md) Auth edge |
| t03 | SIWE-class message builder | Stable message string for `personal_sign`; JSDoc invariant login≠money-sign. **REQ:** §2 |
| t04 | `verifyAddressProof(challengeId, signature)` | Recover signer via ethers; match address; consume challenge → AddressProof. **Arch:** AddressProof |
| t05 | Reject paths | Wrong signer / expired / replay / unknown id → typed errors (fail-closed) |
| t06 | Unit fixtures | Valid proof; invalid signer; expired; replay — prep AC-A02. **Arch:** [`00-overview.md`](../../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md) verify surfaces |

## Validation Gate
- [x] `cd capybara && npm test` (new unit for challenge/verify) — 349 passing (2026-11-20T08:45:34Z)
