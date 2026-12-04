# STORY-SCR-CAPY-AUTH-03 — DualAuthGate before RoleGate

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-03-dual-auth-gate`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-20T08:58:39Z · pkg-000056 · source retained)
- **Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) §2 Gate · AC-A01 · AC-A03
- **Architecture:** [`../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md`](../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md) · [`00-overview.md`](../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md)
- **Depends:** AUTH-02
- **Blocks:** AUTH-04
- **Execution skill:** `secure-code-guardian`
- **Materialized:** `2026-11-20T08:29:19Z`

## Scope
- DualAuthGate module: no completed dual-auth (valid bearer session + bind) → deny family capability (AC-A01) on gated product entry under test.
- After allow: resolve ActorContext from membership; role from membership, not client claim (AC-A03).
- Set/use `membership.userId` when linking authenticated Supabase Auth user.
- Order: DualAuthGate → RoleGate → action (do not merge gates).
- CLI: document residual / coexistence — product AC-A01 claimed on host path when Present; modules testable without Railway.

## Out of scope
- Bootstrap (AUTH-04); invite (REQ-05); REQ-06 catalog expand
- Changing RoleGate capability id set
- Claiming CLI dual-auth Done
- Cookie-based gate

## Verified current state
- RoleGate Present: [`packages/core/src/roleGate/`](../../../../packages/core/src/roleGate/) + `runWithRoleGate` in actions
- DualAuthGate: **Absent**
- `userId` optional on membership / ActorContext: Present, unused for auth ([`actorContext.js:39-42`](../../../../packages/core/src/membership/actorContext.js))

## Acceptance Criteria
- [x] Family capability without dual-auth → rejected (AC-A01) on gated entry under test
- [x] Allowed path uses membership role for RoleGate, not client role claim (AC-A03)
- [x] Authed userId on ActorContext when membership.userId Present
- [x] RoleGate remains separate (no dual-auth logic inside capability allow table)
- [x] Bearer absence / invalid bearer → deny

## Точки в коде
- [`packages/core/src/roleGate/`](../../../../packages/core/src/roleGate/)
- [`packages/core/src/membership/actorContext.js:39-42`](../../../../packages/core/src/membership/actorContext.js)
- [`packages/core/src/membership/MembershipStore.js`](../../../../packages/core/src/membership/MembershipStore.js) (`listMembershipsByUserId`, optional `userId`)
- [`packages/core/src/actions/index.js`](../../../../packages/core/src/actions/index.js) (`runWithRoleGate`)
- Target (logical): `packages/core/src/auth/` DualAuthGate + wire helper (filenames TBD P1.3)

## Dependencies
AUTH-02. Soft: ROLE-02 Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | `DualAuthGate` API | `(bearer, …) → deny \| { userId, … }` fail-closed. **Arch:** [`01-trust-boundaries-and-components.md`](../../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md) DualAuthGate |
| t02 | Wire order helper | Thin `runWithDualAuthThenRoleGate` (or equiv.): DualAuth **before** RoleGate; do **not** put auth into `capabilities.js`. **Arch:** [`00-overview.md`](../../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md) mermaid |
| t03 | Resolve membership by userId/address | Use `listMembershipsByUserId` / address lookup; set `membership.userId` when linking Supabase Auth user |
| t04 | ActorContext after allow | `buildActorContext` copies userId; role from membership only (AC-A03) |
| t05 | Thin harness one gated path | Unit: deny without bearer; allow with valid bearer+membership then RoleGate. Mirror ROLE-02 harness pattern |
| t06 | CLI residual note | Short JSDoc/doc note: product AC-A01 = host/modules under test; CLI ungated residual. **Arch:** F4 host-primary |
| t07 | Unit AC-A01/A03 | Missing/invalid bearer → deny; client-claimed role ignored |

## Validation Gate
- [x] Unit: deny without bearer/session; allow with valid session + membership; role from membership
- [x] `cd capybara && npm test` — 364 passing (2026-11-20T08:58:39Z)
