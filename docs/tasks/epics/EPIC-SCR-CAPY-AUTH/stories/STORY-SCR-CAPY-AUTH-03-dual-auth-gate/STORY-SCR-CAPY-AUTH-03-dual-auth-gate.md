# STORY-SCR-CAPY-AUTH-03 — DualAuthGate before RoleGate

## Meta
- **Key:** `STORY-SCR-CAPY-AUTH-03-dual-auth-gate`
- **Epic:** `EPIC-SCR-CAPY-AUTH`
- **Status:** 🟢 Done (P3 2026-11-20T08:58:39Z)
- **Parent REQ:** [`../../../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../../../requirements/04-dual-auth-wallet-supabase-user.md) §2 Gate · AC-A01 · AC-A03
- **Architecture:** [`../../../../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md`](../../../../../architecture/04-dual-auth-wallet-supabase-user/01-trust-boundaries-and-components.md)
- **Depends:** AUTH-01+02 Present · soft ROLE-02
- **Blocks:** AUTH-04
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-dual-auth/STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md`
- **Package:** `pkg-000056-20261120-capy-auth-03-dual-auth-gate`

CommonJS. Host-agnostic modules + unit tests. DualAuthGate → RoleGate → action (do not merge). Bearer (not cookie). No invent Railway host claim.

## Scope
- DualAuthGate: no completed dual-auth → deny family capability (AC-A01) on gated entry under test.
- After allow: ActorContext from membership; role from membership not client claim (AC-A03).
- Set/use membership.userId when linking authenticated Supabase Auth user.
- Order helper: DualAuth before RoleGate; do not put auth into capabilities.js.
- CLI residual note only.

## Out of scope
- Bootstrap (AUTH-04); invite; REQ-06 catalog; change RoleGate capability ids; claim CLI dual-auth Done; cookie gate

## Verified current state (as-of-P3)
- DualAuthGate: **Present** — `dualAuthGate.js` · `runWithDualAuthThenRoleGate.js`
- membership.bindUserId / listMembershipsByAddress: **Present**
- RoleGate separate; capabilities.js without dual-auth

## Acceptance Criteria
- [x] Family capability without dual-auth → rejected (AC-A01) on gated entry under test
- [x] Allowed path uses membership role for RoleGate, not client role claim (AC-A03)
- [x] Authed userId on ActorContext when membership.userId Present
- [x] RoleGate remains separate (no dual-auth logic inside capability allow table)
- [x] Bearer absence / invalid bearer → deny

## Точки в коде
- Target: `packages/core/src/auth/` DualAuthGate + wire helper
- Soft consume: `packages/core/src/roleGate/` · `packages/core/src/membership/`
- Tests: `tests/unit/auth-dual-auth-gate.test.js`

## Dependencies
AUTH-01+02. Soft: ROLE-02 Done.

## Task queue (pkg-000056-20261120-capy-auth-03-dual-auth-gate)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-dual-auth-gate-api](task-scr-capybara-t01-dual-auth-gate-api/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-wire-order-helper](task-scr-capybara-t02-wire-order-helper/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-resolve-membership-userid](task-scr-capybara-t03-resolve-membership-userid/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-actor-context-after-allow](task-scr-capybara-t04-actor-context-after-allow/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-thin-harness-gated-path](task-scr-capybara-t05-thin-harness-gated-path/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-cli-residual-note](task-scr-capybara-t06-cli-residual-note/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-unit-aca01-aca03](task-scr-capybara-t07-unit-aca01-aca03/README.md) | 🟢 Done |

## Validation Gate
- [x] Unit: deny without bearer/session; allow with valid session + membership; role from membership
- [x] `cd capybara && npm test` — **364 passing** (2026-11-20T08:58:39Z)

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md](story-acceptance-gate-STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md) PASS
