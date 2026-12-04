# Target technical architecture — Family roles and capability matrix

**UTC:** 2026-11-19T21:10:50Z  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `03-family-roles-and-capability-matrix`  
**Mode:** system package (this overview + siblings)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) | Functional REQ (roles, matrix §3, AC-R01…R09) |
| Story scope | **none** (0 STORY files in this run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-03-family-roles-and-capability-matrix-2026-11-19.md`](../../analysis/zeya888.target-tech-arch-interview-03-family-roles-and-capability-matrix-2026-11-19.md) |
| Sibling REQ (pointers only) | [`04-dual-auth…`](../../requirements/04-dual-auth-wallet-supabase-user.md) · [`05-membership…`](../../requirements/05-family-membership-parent-adds-child.md) · [`06-catalog…`](../../requirements/06-role-scoped-capability-catalog.md) |
| As-is | [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md) · [`../../../packages/core/src/WalletRegistry.js`](../../../packages/core/src/WalletRegistry.js) · [`../../../packages/core/src/actions/`](../../../packages/core/src/actions/) |

**Split:** REQ-03 stays product-facing (who may do what). This package is **how** role model + enforcement sit in the Node core/CLI process — not NEW STORY/pkg/code.

**Functional vs tech:** §2–§3 / AC-R* = product; RoleGate, ActorContext, WalletRegistry adapter = tech (interview).

## Target technical architecture of the focus

In-process modules beside existing router/actions. Capability allow/deny uses ids from **REQ-06** (not a copy of the matrix inside this package). Dual-auth storage and invite flows are **out of scope** here (REQ-04/05).

```mermaid
flowchart TD
  entry[CLI_or_future_host]
  actor[ActorContext]
  gate[RoleGate]
  catalog[REQ06_capability_ids]
  actions[Core_actions]
  adapter[WalletName_adapter]
  registry[WalletRegistry]
  entry --> actor
  actor --> gate
  catalog --> gate
  gate -->|allow| actions
  adapter --> actor
  registry --> adapter
  actions --> registry
```

| Module (logical) | Responsibility |
|------------------|----------------|
| ActorContext | Who acts: membership id, role, address, family id(s) for the call |
| RoleGate | Shared allow/deny **before** Action; inputs: actor + capabilityId + resource scope |
| Capability catalog bind | Resolve allow matrix from REQ-06 ids (SSOT); this package does not duplicate § catalog rows |
| WalletName adapter | Map legacy `tristan`/`bastian`/`parent` → seed Membership in one family during coexistence |
| Actions | Existing money/domain actions; call only after gate allow; pass actor for attribution |

Siblings: [01-domain-model-and-actor-context.md](./01-domain-model-and-actor-context.md) · [02-rolegate-and-enforcement.md](./02-rolegate-and-enforcement.md) · [03-cli-coexistence-wallet-adapter.md](./03-cli-coexistence-wallet-adapter.md)

## Ownership / contracts (decided)

| Contract | Rule |
|----------|------|
| Roles | `parent` \| `child` only; role mutation capability Absent |
| Address ↔ role | One address → one role globally (AC-R07) |
| Multi-family | One user may hold multiple Memberships (AC-R06) |
| Equal parents | Same product capabilities on pool/children (AC-R03) |
| Enforcement | At action time via RoleGate (REQ §2) |
| Attribution | Every parent mutation carries concrete actor id (AC-R05) |
| Child scope | Resource ids must be in ActorContext-allowed set (AC-R04) |
| Membership persistence | **Unknown** until REQ-04 / Phase 2 identity runtime — logical model only here |
| Packaging / image | **N/A** for this focus (local/in-process; Railway = ROADMAP Phase 1+) |

## Runtime / packaging / verify / env

- **Runtime:** RoleGate + ActorContext as in-process modules next to `packages/core` actions (interview DP6).  
- **Packaging:** N/A («Git ownership ≠ image packaging» does not apply to this focus).  
- **Verify (target):** unit tests for RoleGate allow/deny + scope; adapter mapping; production entry remains CLI until host exists — do not claim implemented.  
- **Env:** legacy `CAPYBARA_WALLET` remains adapter input during coexistence; membership-backed actor is preferred when Present.

## Coexistence with as-is

- Today roles ≈ wallet names: `KNOWN_WALLETS = ['tristan','bastian','parent']` ([`WalletRegistry.js:5-6`](../../../packages/core/src/WalletRegistry.js)).  
- Actions select wallet via `CAPYBARA_WALLET` (e.g. [`actions/index.js`](../../../packages/core/src/actions/index.js)); children hard-checked in places such as [`AdvanceLedgerAction.js:136-138`](../../../packages/core/src/actions/AdvanceLedgerAction.js).  
- Attribution today may be literal `'parent'` (e.g. [`ActivityPayoutAction.js:370`](../../../packages/core/src/actions/ActivityPayoutAction.js)) — target requires concrete actor id.  
- Adapter seam: see sibling `03-cli-coexistence-wallet-adapter.md`.

## Open questions

- U1: Physical store for Membership (Supabase / other) — REQ-04 / Phase 2.  
- U2: Railway production entry — not REQ-03.  
- U3: Deprecation date for env wallet-name adapter.

## Explicit Not in this doc

NEW STORY keys · NEW pkg · P3 · product code · dual-auth/invite implementation · full capability table (REQ-06) · custody/money-sign · invented DB schemas · invented deploy contracts.
