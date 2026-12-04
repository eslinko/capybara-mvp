# STORY-SCR-CAPY-ROLE-04 — WalletRegistry / env compatibility adapter

## Meta
- **Key:** `STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter`
- **Epic:** `EPIC-SCR-CAPY-ROLE`
- **Status:** 🟢 Done (P3 2026-11-19T22:12:08Z)
- **Parent REQ:** [`../../../../../requirements/03-family-roles-and-capability-matrix.md`](../../../../../requirements/03-family-roles-and-capability-matrix.md) §1 (один контракт / CLI inheritance)
- **Architecture:** [`../../../../../architecture/03-family-roles-and-capability-matrix/03-cli-coexistence-wallet-adapter.md`](../../../../../architecture/03-family-roles-and-capability-matrix/03-cli-coexistence-wallet-adapter.md)
- **Depends:** ROLE-01 Done · ROLE-02 Done
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-roles/STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-roles/STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md`
- **Package:** `pkg-000053-20261119-capy-role-04-wallet-registry-adapter`

CommonJS. Compatibility adapter only (DP3-B). No invent Supabase. No delete `.env` keys. No custody change.

## Scope
- Adapter: legacy wallet names `tristan`|`bastian`|`parent` + config addresses → seed Membership(s) in one default family when Membership persistence Absent.
- Build ActorContext for RoleGate from adapter; `WalletRegistry.resolve` remains address/key resolver.
- Prefer Membership-backed actor when Present; adapter = fallback.
- Document deprecation as technical debt (removal date Unknown).

## Out of scope
- Deleting `.env` keys; custody change; permanent dual ungated CLI; invent Supabase; rewriting all actions.

## Verified current state (as-of-Done)
- Adapter **Present** — `packages/core/src/membership/walletRegistryAdapter.js`.
- `WalletRegistry.js:5-6` fixed names; `:22+` resolve unchanged.
- `CAPYBARA_WALLET` in actions (`packages/core/src/actions/index.js`).
- Membership / RoleGate: **Present** (ROLE-01/02).
- Child hardcodes e.g. `AdvanceLedgerAction.js:136-138` (full rewrite OOS).

## Acceptance Criteria
- [x] Unit: map parent/tristan/bastian → Membership roles parent/child with config addresses
- [x] Unit: RoleGate receives ActorContext from adapter without Membership persistence
- [x] Model still allows ≥2 children/parents without requiring those literal names as sole identity (AC-R02 via ROLE-01 + adapter only as bridge)

## Точки в коде
- Known: `packages/core/src/WalletRegistry.js`, `packages/core/src/config/build.js` (addresses)
- Target: `packages/core/src/membership/` wallet-registry adapter module (name APPLY lock: `walletRegistryAdapter.js`)
- Tests (APPLY lock): `tests/unit/wallet-registry-membership-adapter.test.js`
- Doc note (APPLY lock): short deprecation note in `docs/ARCHITECTURE.md` (or adapter module header + ARCHITECTURE cross-link)

## Dependencies
ROLE-01 Done · ROLE-02 Done.

## Task queue (pkg-000053-20261119-capy-role-04-wallet-registry-adapter)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-seed-memberships-from-wallet-names](task-scr-capybara-t01-seed-memberships-from-wallet-names/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-actor-context-from-adapter](task-scr-capybara-t02-actor-context-from-adapter/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-prefer-membership-backed-actor](task-scr-capybara-t03-prefer-membership-backed-actor/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-keep-walletregistry-resolve](task-scr-capybara-t04-keep-walletregistry-resolve/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-wire-adapter-rolegate-unit-path](task-scr-capybara-t05-wire-adapter-rolegate-unit-path/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-doc-note-tech-debt](task-scr-capybara-t06-doc-note-tech-debt/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-unit-adapter-rolegate-acr02](task-scr-capybara-t07-unit-adapter-rolegate-acr02/README.md) | 🟢 Done |

## Validation Gate
- [x] `cd capybara && npm test` (adapter → ActorContext → RoleGate) — 340 passing (2026-11-19T22:12:08Z)

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md](story-acceptance-gate-STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md) PASS
