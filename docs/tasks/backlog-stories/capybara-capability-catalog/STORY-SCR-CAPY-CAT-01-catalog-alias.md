# STORY-SCR-CAPY-CAT-01 — CatalogAlias + seed map

## Meta
- **Key:** `STORY-SCR-CAPY-CAT-01-catalog-alias`
- **Epic:** `EPIC-SCR-CAPY-CAT`
- **Status:** 🟢 Done (P3 2026-11-20T14:20:09Z · P8 2026-11-20T14:22:48Z)
- **Parent REQ:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) §0 divergence · §3 ids · AC-C01 · AC-C06
- **Architecture:** [`../../architecture/06-role-scoped-capability-catalog/01-catalog-ssot-and-alias.md`](../../architecture/06-role-scoped-capability-catalog/01-catalog-ssot-and-alias.md) · [`00-overview.md`](../../architecture/06-role-scoped-capability-catalog/00-overview.md)
- **Depends:** — (soft: ROLE-02 Done)
- **Blocks:** CAT-02, CAT-03
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T13:19:08Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-01-catalog-alias/`](../../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-01-catalog-alias/) · APPLY `2026-11-20T14:16:56Z`

## Scope
- Host-agnostic **modules + unit tests**.
- Logical **CatalogAlias**: input capability id → mapped coarse id | unmapped deny | (deny-always handled in CAT-02).
- Seed map **only** from REQ §0 + arch-01 table (no silent closest outside table). `charge.*` → closest `multi_child.debit` per arch seed.
- Coarse id already in `CAPABILITIES` → passthrough.
- Do **not** expand `ALLOW_BY_ROLE` to full §3; do **not** invent `family.invite_member` as RoleGate id (alias → `family.members_settings`).
- `bootstrap.pool_and_founder` **not** aliased into RoleGate (AUTH flow).

## Out of scope
- Deny-always mint/deploy wire (CAT-02)
- Parent/child matrix harness (CAT-03)
- MCP/Skill · Railway · rewrite REQ §3 · subject Debt/Advance rules

## Verified current state
- Coarse catalog Present: [`packages/core/src/roleGate/capabilities.js:8-21`](../../../../packages/core/src/roleGate/capabilities.js) (12 ids); comment ROLE-02 ≠ full REQ-06 (`:3-5`)
- Unknown → deny: [`packages/core/src/roleGate/decide.js:42-44`](../../../../packages/core/src/roleGate/decide.js)
- CatalogAlias module: **Present** — catalogAlias.js + catalogAliasSeed.js
- createInvite gated by `family.members_settings` (INV) — alias target for `family.invite_member`

## Acceptance Criteria
- [x] Unit: representative §3 ids from seed map resolve to documented coarse (AC-C01 trace)
- [x] Unit: unmapped (`family.overview`, `advance.*`) → deny fail-closed
- [x] Unit: coarse passthrough (`profile.self`, `debt`, …) unchanged
- [x] Unit: `family.invite_member` → `family.members_settings` (no new RoleGate id)
- [x] Documented successor path for AC-C06 = alias map (not chat text)

## Точки в коде
- [`packages/core/src/roleGate/capabilities.js`](../../../../packages/core/src/roleGate/capabilities.js) (`CAPABILITIES`, `isKnownCapability` `:52-54`)
- [`packages/core/src/roleGate/decide.js`](../../../../packages/core/src/roleGate/decide.js)
- [`packages/core/src/roleGate/index.js`](../../../../packages/core/src/roleGate/index.js)
- Target (logical): `packages/core/src/roleGate/` CatalogAlias + seed map (filename TBD P1.3; name ≠ create)

## Dependencies
Soft: ROLE-02 Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | CatalogAlias resolve API | `(capabilityId) → { kind: mapped\|passthrough\|unmapped, coarseId? }`; empty/non-string → unmapped/fail-closed. Kind `deny-always` reserved for CAT-02 (mint/deploy). **Arch:** [`01-catalog-ssot-and-alias.md`](../../../architecture/06-role-scoped-capability-catalog/01-catalog-ssot-and-alias.md) CatalogAlias logical · [`00-overview.md`](../../../architecture/06-role-scoped-capability-catalog/00-overview.md) mermaid |
| t02 | Seed map table | Implement checklist = arch-01 seed rows only (no silent guess): `profile.self`; family invite/settings; `pool.view` / `pool.payout_out`; `charge.single`/`charge.group`; `transfer.child_to_pool`; `academic.record`; debt.* / `debt.sanction`; cashout.*; history.*; plus unmapped/non-aliased rows in t07. **Arch:** [`01-…`](../../../architecture/06-role-scoped-capability-catalog/01-catalog-ssot-and-alias.md) seed table |
| t03 | Coarse passthrough | If id ∈ `CAPABILITIES` / `isKnownCapability` → passthrough + same coarseId. **As-is:** [`capabilities.js:8-21`](../../../../packages/core/src/roleGate/capabilities.js) · [`capabilities.js:52-54`](../../../../packages/core/src/roleGate/capabilities.js) |
| t04 | Family aliases | `family.invite_member` / `family.settings` → `family.members_settings` (do **not** invent RoleGate id). **Arch:** seed · INV coexistence |
| t05 | Pool / ledger bridges | `pool.view`→`pool.balance`; `pool.payout_out`→`payout.fixed_edu_daily`; `charge.single`/`charge.group`→`multi_child.debit`; `transfer.child_to_pool`→`capy.return_to_parent`; `academic.record`→`education.records`. **Arch:** seed table |
| t06 | Debt / cashout / history bridges | `debt.create`/`forgive`/`fine`/`limits`/`repay`/`view`→`debt`; `debt.sanction`→`sanctions`; cashout.*→`cashout.request`; `history.family`/`history.self`→`family.journal`. **Arch:** seed table |
| t07 | Non-aliased + unmapped | `bootstrap.pool_and_founder` **not** aliased (AUTH flow). Unmapped deny: `family.overview`, `advance.*`. **Arch:** seed · REQ §0 |
| t08 | Unit AC-C01 / AC-C06 | Representative map assertions; export/document seed as AC-C06 successor path (not chat text). **Arch:** AC-C06 note in [`01-…`](../../../architecture/06-role-scoped-capability-catalog/01-catalog-ssot-and-alias.md) |

## Validation Gate
- [x] Unit: seed map + unmapped deny + passthrough
- [x] `cd capybara && npm test` → **405 passing**
