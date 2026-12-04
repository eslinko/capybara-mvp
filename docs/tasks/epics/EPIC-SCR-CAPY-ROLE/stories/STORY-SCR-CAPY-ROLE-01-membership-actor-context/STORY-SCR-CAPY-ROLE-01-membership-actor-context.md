# STORY-SCR-CAPY-ROLE-01 — Membership + ActorContext domain

## Meta
- **Key:** `STORY-SCR-CAPY-ROLE-01-membership-actor-context`
- **Epic:** `EPIC-SCR-CAPY-ROLE`
- **Status:** 🟢 Done (P3 2026-11-19T21:50:19Z)
- **Parent REQ:** [`../../../../../requirements/03-family-roles-and-capability-matrix.md`](../../../../../requirements/03-family-roles-and-capability-matrix.md) §2
- **Architecture:** [`../../../../../architecture/03-family-roles-and-capability-matrix/01-domain-model-and-actor-context.md`](../../../../../architecture/03-family-roles-and-capability-matrix/01-domain-model-and-actor-context.md)
- **Depends:** —
- **Blocks:** ROLE-02…04
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-roles/STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-roles/STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`
- **Package:** `pkg-000050-20261119-capy-role-01-membership-actor-context`

Modules stay CommonJS. No invent Supabase schema. Persistence Unknown → REQ-04.

## Scope
- Логические сущности Family / Membership / ActorContext в core (in-memory или test fixture store — **без** invent Supabase schema; persistence = Unknown → REQ-04).
- Инварианты: роли только `parent`|`child`; address → одна роль глобально; multi-family memberships; запрет смены роли; ≥2 parent и ≥2 child без зашитых имён в модели.
- ActorContext: membership id, role, address, familyId.

## Out of scope
- RoleGate wiring; dual-auth; invite; WalletRegistry adapter; attribution journal writes; REQ-06 catalog.

## Verified current state (as-of-Done)
- Membership / ActorContext: **Present** — `packages/core/src/membership/`.
- As-is WalletRegistry names still at [`WalletRegistry.js:5-6`](../../../../../../packages/core/src/WalletRegistry.js) (adapter = ROLE-04).

## Acceptance Criteria
- [x] Unit: только роли parent|child (AC-R01)
- [x] Unit: ≥2 parent + ≥2 child без hardcoded display names in model (AC-R02)
- [x] Unit: один user — несколько Memberships (AC-R06)
- [x] Unit: один address не может получить разные roles (AC-R07)
- [x] Unit: нет API/capability смены role (AC-R08)

## Точки в коде
- Known tension: `packages/core/src/WalletRegistry.js:5-6`
- Implemented: `packages/core/src/membership/` (`MembershipStore.js`, `roles.js`, `actorContext.js`, `allowedResources.js`, `index.js`)
- Tests: `tests/unit/membership-actor-context.test.js`

## Dependencies
None.

## Task queue (pkg-000050)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-family-membership-store](task-scr-capybara-t01-family-membership-store/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-membership-invariants](task-scr-capybara-t02-membership-invariants/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-multi-family-memberships](task-scr-capybara-t03-multi-family-memberships/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-actor-context-builder](task-scr-capybara-t04-actor-context-builder/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-allowed-resource-set](task-scr-capybara-t05-allowed-resource-set/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-unit-fixtures-ac](task-scr-capybara-t06-unit-fixtures-ac/README.md) | 🟢 Done |

## Validation Gate
- [x] `cd capybara && npm test` (новые unit для membership/ActorContext invariants) — 316 passing

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-ROLE-01-membership-actor-context.md](story-acceptance-gate-STORY-SCR-CAPY-ROLE-01-membership-actor-context.md) PASS
