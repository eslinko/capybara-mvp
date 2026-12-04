# STORY-SCR-CAPY-ROLE-04 — WalletRegistry / env compatibility adapter

## Meta
- **Key:** `STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter`
- **Epic:** `EPIC-SCR-CAPY-ROLE`
- **Status:** 🟢 Done (P3 2026-11-19T22:12:08Z · tip pkg-000053 · gate PASS · npm test 340 · source retained)
- **Parent REQ:** [`../../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) §1 (один контракт / CLI inheritance)
- **Architecture:** [`../../architecture/03-family-roles-and-capability-matrix/03-cli-coexistence-wallet-adapter.md`](../../architecture/03-family-roles-and-capability-matrix/03-cli-coexistence-wallet-adapter.md)
- **Depends:** ROLE-01, ROLE-02
- **Blocks:** —
- **Execution skill:** `javascript-pro`

## Scope
- Adapter: legacy wallet names `tristan`|`bastian`|`parent` + config addresses → seed Membership(s) in one default family when Membership persistence Absent.
- Build ActorContext for RoleGate from adapter; `WalletRegistry.resolve` remains address/key resolver.
- Document deprecation as technical debt (removal date Unknown).

## Out of scope
- Deleting `.env` keys; custody change; permanent dual ungated CLI; Supabase.

## Verified current state
- Adapter **Present:** `packages/core/src/membership/walletRegistryAdapter.js`
- [`WalletRegistry.js:5-6`](../../../../packages/core/src/WalletRegistry.js), `:22+` resolve unchanged
- `CAPYBARA_WALLET` in actions (`packages/core/src/actions/index.js`)
- Child hardcodes e.g. [`AdvanceLedgerAction.js:136-138`](../../../../packages/core/src/actions/AdvanceLedgerAction.js) (full rewrite OOS)

## Acceptance Criteria
- [x] Unit: map parent/tristan/bastian → Membership roles parent/child with config addresses
- [x] Unit: RoleGate receives ActorContext from adapter without Membership persistence
- [x] Model still allows ≥2 children/parents without requiring those literal names as sole identity (AC-R02 via ROLE-01 + adapter only as bridge)

## Точки в коде
- `packages/core/src/WalletRegistry.js`
- `packages/core/src/config/build.js` (addresses — verify at implement)
- Actions env `CAPYBARA_WALLET`

## Dependencies
ROLE-01, ROLE-02.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Seed Memberships from wallet names | Map `tristan`\|`bastian`\|`parent` + config addresses → one default family. **Arch:** [`03-cli-coexistence-wallet-adapter.md`](../../../architecture/03-family-roles-and-capability-matrix/03-cli-coexistence-wallet-adapter.md) DP3-B step 1 |
| t02 | ActorContext from adapter | When Membership persistence Absent. **Arch:** DP3-B step 2 |
| t03 | Prefer Membership-backed actor | Adapter = fallback only. **Arch:** DP3-B step 4 |
| t04 | Keep WalletRegistry.resolve | Address/key resolver unchanged; no custody change. **Arch:** DP3-B step 3; as-is `WalletRegistry.js:22+` |
| t05 | Wire adapter → RoleGate unit path | CLI env `CAPYBARA_WALLET` → ActorContext → gate. **Arch:** Target coexistence |
| t06 | Doc note tech debt | Adapter deprecated later; removal date Unknown (U3). **Arch:** Deprecation |
| t07 | Unit adapter + RoleGate + AC-R02 bridge | Adapter ActorContext accepted by gate; model still allows ≥2 without name-as-sole-id. **Arch:** overview Verify + AC-R02 |

## Validation Gate
- [x] `cd capybara && npm test` (adapter → ActorContext → RoleGate) — 340 passing (2026-11-19T22:12:08Z)
