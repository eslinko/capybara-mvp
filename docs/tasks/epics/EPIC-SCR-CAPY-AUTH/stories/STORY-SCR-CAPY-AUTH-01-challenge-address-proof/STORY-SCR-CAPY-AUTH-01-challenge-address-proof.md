# STORY-SCR-CAPY-AUTH-01 — Challenge + address proof (SIWE-class)

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-01-challenge-address-proof`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-20T08:45:34Z)
- **Parent REQ:** [`../../../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../../../requirements/04-dual-auth-wallet-supabase-user.md) §2 Level 1
- **Architecture:** [`../../../../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md`](../../../../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md)
- **Depends:** soft ROLE membership Present
- **Blocks:** AUTH-02…04
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md`
- **Package:** `pkg-000054-20261120-capy-auth-01-challenge-address-proof`

CommonJS. Host-agnostic modules + unit tests. No invent HTTP public API / Supabase Auth / DualAuthGate / MetaMask UI.

## Scope
- `AuthChallenge`: issue one-time challenge bound to address (+ expiry).
- Verify SIWE-class signature over challenge (non-custodial wallet proof).
- Reject invalid / replayed / expired proofs.
- Login signature ≠ money-sign (document invariant only).

## Out of scope
- Supabase Auth create/link / bearer (AUTH-02); DualAuthGate (AUTH-03); bootstrap (AUTH-04)
- MetaMask UI / ADMIN; invite; custody; invent frozen HTTP routes; invent Railway/Supabase DDL

## Verified current state (as-of-P3)
- SIWE / challenge module: **Present** — `packages/core/src/auth/`
- Membership `normalizeAddress` reused; ethers verifyMessage
- RoleGate Present ≠ dual-auth

## Acceptance Criteria
- [x] Unit: valid signature over issued challenge → AddressProof accepted (prep AC-A02)
- [x] Unit: wrong signer / bad payload / expired challenge → reject
- [x] Unit: challenge single-use (replay rejected)
- [x] Doc/invariant: login proof ≠ on-chain money signature (REQ §2)

## Точки в коде
- Target: `packages/core/src/auth/` (ChallengeStore, issueChallenge, buildSiweClassMessage, verifyAddressProof)
- Tests: `tests/unit/auth-challenge-address-proof.test.js`
- Soft seams: `packages/core/src/membership/` · `packages/core/src/roleGate/`

## Dependencies
None hard. Soft: ROLE-01…02 Done.

## Task queue (pkg-000054-20261120-capy-auth-01-challenge-address-proof)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-challenge-store-inmemory](task-scr-capybara-t01-challenge-store-inmemory/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-issue-challenge](task-scr-capybara-t02-issue-challenge/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-siwe-class-message-builder](task-scr-capybara-t03-siwe-class-message-builder/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-verify-address-proof](task-scr-capybara-t04-verify-address-proof/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-reject-paths-failclosed](task-scr-capybara-t05-reject-paths-failclosed/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-unit-fixtures-challenge-verify](task-scr-capybara-t06-unit-fixtures-challenge-verify/README.md) | 🟢 Done |

## Validation Gate
- [x] `cd capybara && npm test` (new unit for challenge/verify) — **349 passing** (2026-11-20T08:45:34Z)

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md](story-acceptance-gate-STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md) PASS
