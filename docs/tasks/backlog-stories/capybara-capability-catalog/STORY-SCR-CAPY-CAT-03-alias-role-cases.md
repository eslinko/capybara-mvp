# STORY-SCR-CAPY-CAT-03 — Alias role cases + coexistence

## Meta
- **Key:** `STORY-SCR-CAPY-CAT-03-alias-role-cases`
- **Epic:** `EPIC-SCR-CAPY-CAT`
- **Status:** 🟢 Done (P3 2026-11-20T14:48:07Z · P8 2026-11-20T14:50:06Z)
- **Parent REQ:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) §2 locks · AC-C02 · AC-C03 · AC-C04 (role control only)
- **Architecture:** [`../../architecture/06-role-scoped-capability-catalog/03-coexistence-and-verify.md`](../../architecture/06-role-scoped-capability-catalog/03-coexistence-and-verify.md) · [`02-rolegate-bind-and-forbidden.md`](../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md)
- **Depends:** CAT-01, CAT-02
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T13:19:08Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-03-alias-role-cases/`](../../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-03-alias-role-cases/) · APPLY `2026-11-20T14:39:10Z`

## Scope
- Unit harness: §3 ids through CatalogAlias → RoleGate for representative cases:
  - Parent-only via alias to parent-only coarse: e.g. `family.invite_member` → `family.members_settings` (child false) (AC-C02 partial)
  - `advance.*` unmapped → deny for child create advance (AC-C02 partial)
  - Child + `debt.repay` → alias `debt` + child allow on coarse (AC-C03 **role** only; balance rules = REQ-01 OOS)
  - Child + `history.self` → `family.journal` allow (AC-C04 **role** only; journal content types = domain OOS)
  - Parent + `pool.payout_out` → maps to coarse payout path allow for parent
- Coexistence: existing coarse callers need **no** mandatory rename; createInvite stays on `family.members_settings`.
- **Honesty residual (locked):** coarse `debt` / `payout.fixed_edu_daily` currently child **true** in `ALLOW_BY_ROLE` — fine `debt.create` / `pool.payout_out` child-deny **not** fully enforced by alias alone (arch-02 gap). Document residual; do **not** claim full AC-C02 Done; no silent selective expand in this story.

## Out of scope
- MCP/Skill implement · Railway · REQ-01 repay balance logic · journal projection content · catalog expand / selective fine ids · UI

## Verified current state
- `ALLOW_BY_ROLE` child false: `pool.balance`, `multi_child.debit`, `family.members_settings` ([`capabilities.js:32-43`](../../../../packages/core/src/roleGate/capabilities.js))
- Child true includes `debt`, `payout.fixed_edu_daily`, `family.journal`, …
- Actions/invite use coarse `runWithRoleGate` (Present)

## Acceptance Criteria
- [x] Unit: child + `family.invite_member` → deny (via alias → members_settings)
- [x] Unit: child + `advance.create` (or any `advance.*`) → deny (unmapped)
- [x] Unit: child + `debt.repay` → RoleGate allow on coarse `debt` (AC-C03 role surface)
- [x] Unit: child + `history.self` → allow on `family.journal` (AC-C04 role surface)
- [x] Unit: parent + `pool.payout_out` → maps to coarse payout path allow for parent
- [x] Document residual: child deny for `debt.create` / pool-out **incomplete** under coarse-only (no false Done on full AC-C02)
- [x] No mandatory rewrite of INV/AUTH coarse call sites

## Точки в коде
- [`packages/core/src/roleGate/`](../../../../packages/core/src/roleGate/) (`capabilities.js` ALLOW_BY_ROLE; decide; CAT-01/02 alias helper when Present)
- [`packages/core/src/invite/createInvite.js:132`](../../../../packages/core/src/invite/createInvite.js) (`CAPABILITIES.FAMILY_MEMBERS_SETTINGS`)
- [`packages/core/src/actions/index.js`](../../../../packages/core/src/actions/index.js) (coarse `runWithRoleGate`)

## Dependencies
CAT-01, CAT-02.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Harness invite_member child deny | Child + `family.invite_member` → alias → `family.members_settings` → deny. **Arch:** [`03-coexistence-and-verify.md`](../../../architecture/06-role-scoped-capability-catalog/03-coexistence-and-verify.md) · [`02-rolegate-bind-and-forbidden.md`](../../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md) parent-only locks. **As-is child false:** [`capabilities.js`](../../../../packages/core/src/roleGate/capabilities.js) `family.members_settings` |
| t02 | Harness advance.* unmapped deny | Child + `advance.create` (or any `advance.*`) → unmapped deny (AC-C02 partial). **Arch:** seed unmapped |
| t03 | Harness debt.repay child allow | Child + `debt.repay` → coarse `debt` allow (AC-C03 **role** only; balance = REQ-01 OOS). **Arch:** [`02-…`](../../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md) child locks |
| t04 | Harness history.self child allow | Child + `history.self` → `family.journal` allow (AC-C04 **role** only; journal content OOS). **Arch:** coexistence verify |
| t05 | Harness parent pool.payout_out | Parent + `pool.payout_out` → `payout.fixed_edu_daily` allow parent. **Arch:** seed bridge |
| t06 | Honesty residual AC-C02 | Fixture/note: child + `debt.create` still allow under coarse `debt` — incomplete fine child-deny; **no** selective expand. Same honesty for pool-out under child-true payout coarse. **Arch:** [`02-…`](../../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md) fine-grained gap · epic lock |
| t07 | Coexistence callers | Document/assert `createInvite` stays `family.members_settings` ([`createInvite.js:132`](../../../../packages/core/src/invite/createInvite.js)); no mandatory rename of [`actions/index.js`](../../../../packages/core/src/actions/index.js) coarse callers. **Arch:** [`03-…`](../../../architecture/06-role-scoped-capability-catalog/03-coexistence-and-verify.md) Migration posture |
| t08 | Verify surfaces note | Unit = alias + RoleGate; production entry = same in-process path as actions/CLI; packaging N/A. **Arch:** [`03-…`](../../../architecture/06-role-scoped-capability-catalog/03-coexistence-and-verify.md) Verify surfaces · [`00-overview.md`](../../../architecture/06-role-scoped-capability-catalog/00-overview.md) packaging N/A |

## Validation Gate
- [x] Unit: representative alias role cases + residual documented
- [x] `cd capybara && npm test` → **422 passing**
