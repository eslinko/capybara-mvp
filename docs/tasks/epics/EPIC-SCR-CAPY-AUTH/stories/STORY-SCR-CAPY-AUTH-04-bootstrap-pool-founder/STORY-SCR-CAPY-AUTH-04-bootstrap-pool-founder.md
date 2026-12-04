# STORY-SCR-CAPY-AUTH-04 — Bootstrap pool address + founder parent

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🔵 tip Active (P1.3 APPLY 2026-11-20T09:02:18Z)
- **Parent REQ:** [`../../../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../../../requirements/04-dual-auth-wallet-supabase-user.md) §3 · AC-A05 · AC-A06
- **Architecture:** [`../../../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md`](../../../../../architecture/04-dual-auth-wallet-supabase-user/03-bootstrap-pool-and-founder.md)
- **Depends:** AUTH-01…03 Present
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md`
- **Package:** `pkg-000057-20261120-capy-auth-04-bootstrap-pool-founder`

CommonJS. Host-agnostic modules + unit tests. Railway live = residual. No invent DDL / invite / custody.

## Scope
- Bootstrap requires signed pool + signed first parent AddressProofs (AC-A05).
- Parent address may equal or differ from pool (AC-A06).
- Success → founder parent membership + logical pool identity; founder dual-auth via AUTH-02 seams.
- Reject repeat bootstrap on live family (invite = REQ-05 OOS).

## Out of scope
- Invite / co-parent / child (REQ-05); Railway YAML; address rebind; custody/money-sign

## Verified current state (as-of-scaffold)
- AUTH-01…03: **Present** under `packages/core/src/auth/`
- MembershipStore createFamily/addMembership/bindUserId: **Present**
- Bootstrap / pool bind module: **Absent**

## Acceptance Criteria
- [ ] Bootstrap without both signed proofs → reject (AC-A05)
- [ ] Same address for pool+parent allowed (AC-A06)
- [ ] Different pool vs parent addresses allowed (AC-A06)
- [ ] Success → founder membership role=`parent` + pool identity recorded (logical)
- [ ] Second bootstrap on same live family → reject

## Точки в коде
- Target (APPLY lock): `packages/core/src/auth/` bootstrap module
- Soft consume: `packages/core/src/membership/` · AUTH-01 proofs · AUTH-02 bind/bearer · AUTH-03 DualAuthGate (optional seam)
- Tests (APPLY lock): `tests/unit/auth-bootstrap-pool-founder.test.js`

## Dependencies
AUTH-01, AUTH-02, AUTH-03.

## Task queue (pkg-000057-20261120-capy-auth-04-bootstrap-pool-founder)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-bootstrap-input-contract](task-scr-capybara-t01-bootstrap-input-contract/README.md) | 🔵 Todo |
| t02 | [task-scr-capybara-t02-verify-two-address-proofs](task-scr-capybara-t02-verify-two-address-proofs/README.md) | 🔵 Todo |
| t03 | [task-scr-capybara-t03-create-family-founder](task-scr-capybara-t03-create-family-founder/README.md) | 🔵 Todo |
| t04 | [task-scr-capybara-t04-record-pool-identity](task-scr-capybara-t04-record-pool-identity/README.md) | 🔵 Todo |
| t05 | [task-scr-capybara-t05-reject-second-bootstrap](task-scr-capybara-t05-reject-second-bootstrap/README.md) | 🔵 Todo |
| t06 | [task-scr-capybara-t06-unit-same-diff-missing-replay](task-scr-capybara-t06-unit-same-diff-missing-replay/README.md) | 🔵 Todo |

## Validation Gate
- [ ] Unit fixtures for same/diff addresses + reject replay bootstrap
- [ ] `cd capybara && npm test`

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md](story-acceptance-gate-STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md) PENDING
