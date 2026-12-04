# STORY-SCR-CAPY-CAT-01 — CatalogAlias + seed map

## Meta
- **Key:** `STORY-SCR-CAPY-CAT-01-catalog-alias`
- **Epic:** `EPIC-SCR-CAPY-CAT`
- **Status:** 🟢 Done (P3 2026-11-20T14:20:09Z · P8 2026-11-20T14:22:48Z)
- **Parent REQ:** [`../../../../../requirements/06-role-scoped-capability-catalog.md`](../../../../../requirements/06-role-scoped-capability-catalog.md) §0 divergence · §3 ids · AC-C01 · AC-C06
- **Architecture:** [`../../../../../architecture/06-role-scoped-capability-catalog/01-catalog-ssot-and-alias.md`](../../../../../architecture/06-role-scoped-capability-catalog/01-catalog-ssot-and-alias.md) · [`00-overview.md`](../../../../../architecture/06-role-scoped-capability-catalog/00-overview.md)
- **Depends:** — (soft: ROLE-02 Done)
- **Blocks:** CAT-02, CAT-03
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-capability-catalog/STORY-SCR-CAPY-CAT-01-catalog-alias.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-capability-catalog/STORY-SCR-CAPY-CAT-01-catalog-alias.md`
- **Package:** `pkg-000061-20261120-capy-cat-01-catalog-alias`
- **Scaffolded:** `2026-11-20T14:16:56Z`

CommonJS. Host-agnostic modules + unit tests. Alias layer only — no full §3 ALLOW_BY_ROLE expand. Deny-always mint/deploy = CAT-02.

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

## Verified current state (as-of-scaffold)
- Coarse catalog Present: `packages/core/src/roleGate/capabilities.js` (12 ids)
- Unknown → deny: `packages/core/src/roleGate/decide.js`
- CatalogAlias module: **Present** — catalogAlias.js + catalogAliasSeed.js

## Acceptance Criteria
- [x] Unit: representative §3 ids from seed map resolve to documented coarse (AC-C01 trace)
- [x] Unit: unmapped (`family.overview`, `advance.*`) → deny fail-closed
- [x] Unit: coarse passthrough (`profile.self`, `debt`, …) unchanged
- [x] Unit: `family.invite_member` → `family.members_settings` (no new RoleGate id)
- [x] Documented successor path for AC-C06 = alias map (not chat text)

## Точки в коде
- `packages/core/src/roleGate/capabilities.js`
- `packages/core/src/roleGate/decide.js`
- `packages/core/src/roleGate/index.js`
- Target (logical): `packages/core/src/roleGate/` CatalogAlias + seed map

## Dependencies
Soft: ROLE-02 Done.

## Technical subtasks

| ID | Folder | Кратко |
|----|--------|--------|
| t01 | task-scr-capybara-t01-catalog-alias-resolve-api | CatalogAlias resolve API |
| t02 | task-scr-capybara-t02-seed-map-table | Seed map table |
| t03 | task-scr-capybara-t03-coarse-passthrough | Coarse passthrough |
| t04 | task-scr-capybara-t04-family-aliases | Family aliases |
| t05 | task-scr-capybara-t05-pool-ledger-bridges | Pool / ledger bridges |
| t06 | task-scr-capybara-t06-debt-cashout-history-bridges | Debt / cashout / history |
| t07 | task-scr-capybara-t07-non-aliased-unmapped | Non-aliased + unmapped |
| t08 | task-scr-capybara-t08-unit-ac-c01-ac-c06 | Unit AC-C01 / AC-C06 |

## Validation Gate
- [x] Unit: seed map + unmapped deny + passthrough
- [x] `cd capybara && npm test` → **405 passing**
