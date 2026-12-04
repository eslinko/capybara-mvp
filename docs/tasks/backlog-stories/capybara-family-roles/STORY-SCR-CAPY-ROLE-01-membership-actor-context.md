# STORY-SCR-CAPY-ROLE-01 — Membership + ActorContext domain

## Meta
- **Key:** `STORY-SCR-CAPY-ROLE-01-membership-actor-context`
- **Epic:** `EPIC-SCR-CAPY-ROLE`
- **Status:** 🟢 Done (P3 2026-11-19T21:50:19Z · P4 OPEN=0 · P8 `dfab8d4`+`19e0dbe` · tip pkg-000050 · gate PASS · npm test 316 · source retained)
- **Parent REQ:** [`../../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) §2
- **Architecture:** [`../../architecture/03-family-roles-and-capability-matrix/01-domain-model-and-actor-context.md`](../../architecture/03-family-roles-and-capability-matrix/01-domain-model-and-actor-context.md)
- **Depends:** —
- **Blocks:** ROLE-02…04
- **Execution skill:** `javascript-pro`

## Scope
- Логические сущности Family / Membership / ActorContext в core (in-memory или test fixture store — **без** invent Supabase schema; persistence = Unknown → REQ-04).
- Инварианты: роли только `parent`|`child`; address → одна роль глобально; multi-family memberships; запрет смены роли; ≥2 parent и ≥2 child без зашитых имён в модели.
- ActorContext: membership id, role, address, familyId.

## Out of scope
- RoleGate wiring; dual-auth; invite; WalletRegistry adapter; attribution journal writes; REQ-06 catalog.

## Verified current state
- Membership / ActorContext: Absent.
- As-is «роли» = wallet names [`WalletRegistry.js:5-6`](../../../../packages/core/src/WalletRegistry.js) (`tristan`|`bastian`|`parent`).

## Acceptance Criteria
- [ ] Unit: только роли parent|child (AC-R01)
- [ ] Unit: ≥2 parent + ≥2 child без hardcoded display names in model (AC-R02)
- [ ] Unit: один user — несколько Memberships (AC-R06)
- [ ] Unit: один address не может получить разные roles (AC-R07)
- [ ] Unit: нет API/capability смены role (AC-R08)

## Точки в коде
- Known tension: `packages/core/src/WalletRegistry.js:5-6`
- Target (logical): `packages/core/src/` roles/membership module — exact filenames TBD at P1.3 (не invent public API сверх REQ/arch)

## Dependencies
None.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | In-memory / fixture Family + Membership store | Store без Supabase; persistence Unknown → REQ-04. **Arch:** [`01-domain-model-and-actor-context.md`](../../../architecture/03-family-roles-and-capability-matrix/01-domain-model-and-actor-context.md) Logical entities |
| t02 | Membership invariants | role ∈ {parent,child}; address → one role globally; role immutable. **Arch:** Constraints from REQ / AC-R01/R07/R08 |
| t03 | Multi-family memberships | Same userId → several Memberships (different familyId). **Arch:** Multi-family; AC-R06 |
| t04 | ActorContext builder | membershipId, role, address, familyId; optional userId slot unused until REQ-04. **Arch:** ActorContext logical contract |
| t05 | Allowed resource set helper | Child=self; parent=family members — pure domain, no RoleGate yet. **Arch:** Child scope (AC-R04 prep) |
| t06 | Unit fixtures AC-R01/R02/R06/R07/R08 | ≥2 parents/children without hardcoded names as sole identity. **Arch:** [`00-overview.md`](../../../architecture/03-family-roles-and-capability-matrix/00-overview.md) Verify |

## Validation Gate
- [ ] `cd capybara && npm test` (новые unit для membership/ActorContext invariants)
