# STORY-SCR-CAPY-AUTH-04 — Bootstrap pool address + founder parent

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🔵 tip Active (P1.3 APPLY 2026-11-20T09:02:18Z · pkg-000057 · source retained)
- **Parent REQ:** [`../../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) §3 · AC-A05 · AC-A06
- **Architecture:** [`../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md`](../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md)
- **Depends:** AUTH-01, AUTH-02, AUTH-03
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T08:29:19Z`

## Scope
- Bootstrap module + unit tests: requires signed **pool** address + signed **first parent** address (AC-A05).
- Parent address may equal or differ from pool (AC-A06).
- On success: founder parent membership + pool identity bind for family; founder dual-auth via AUTH-02 (Supabase Auth + bearer) seams.
- Reject repeat bootstrap on live family (invite = REQ-05 OOS).
- Railway family deploy instance = Phase 1 residual for live proof; logical bootstrap testable in-module.

## Out of scope
- Invite / co-parent / child onboarding (REQ-05)
- Railway deploy YAML / image packaging implement
- Address rebind (AC-A07)
- Custody / money-sign

## Verified current state
- Bootstrap / pool bind: **Absent**
- `addMembership` primitive Present without pending state: [`MembershipStore.js:84+`](../../../../packages/core/src/membership/MembershipStore.js)

## Acceptance Criteria
- [ ] Bootstrap without both signed proofs → reject (AC-A05)
- [ ] Same address for pool+parent allowed (AC-A06)
- [ ] Different pool vs parent addresses allowed (AC-A06)
- [ ] Success → founder membership role=`parent` + pool identity recorded (logical)
- [ ] Second bootstrap on same live family → reject

## Точки в коде
- [`MembershipStore.addMembership` / `createFamily`](../../../../packages/core/src/membership/MembershipStore.js)
- Auth proof from AUTH-01; Supabase Auth + bearer from AUTH-02; DualAuthGate from AUTH-03
- Target (logical): `packages/core/src/auth/` bootstrap module (filenames TBD P1.3)

## Dependencies
AUTH-01, AUTH-02, AUTH-03.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Bootstrap input contract | `{ familyId?, poolAddress, parentAddress, poolProof, parentProof }` — both proofs required (AC-A05). **Arch:** [`03-bootstrap-pool-and-founder.md`](../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md) |
| t02 | Verify two AddressProofs via AUTH-01 | Pool + parent; same or different addresses allowed (AC-A06) |
| t03 | Create family + founder membership | `createFamily` + `addMembership` role=`parent`; bind `userId` via AUTH-02 after parent proof |
| t04 | Record pool identity on family | Logical in-memory field/store on family — **no invent DDL**. **Arch:** FamilyBootstrap |
| t05 | Reject second bootstrap | Live family already bootstrapped → error; invite = REQ-05 OOS |
| t06 | Unit same/diff/missing/replay | Same-address; diff-address; missing proof; second bootstrap reject — AC-A05/A06 |

## Validation Gate
- [ ] Unit fixtures for same/diff addresses + reject replay bootstrap
- [ ] `cd capybara && npm test`
