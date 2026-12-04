# Target technical architecture — Role-scoped capability catalog

**UTC:** 2026-11-20T12:40:46Z  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `06-role-scoped-capability-catalog`  
**Mode:** system package (this overview + siblings)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) | Functional REQ (§2–§3 catalog, AC-C01…C06; §0 as-is divergence) |
| Story scope | **none** (0 STORY files in this run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-06-role-scoped-capability-catalog-2026-11-20.md`](../../analysis/zeya888.target-tech-arch-interview-06-role-scoped-capability-catalog-2026-11-20.md) |
| Sibling arch | [`../03-family-roles-and-capability-matrix/00-overview.md`](../03-family-roles-and-capability-matrix/00-overview.md) · [`../04-dual-auth-wallet-supabase-user/00-overview.md`](../04-dual-auth-wallet-supabase-user/00-overview.md) · [`../05-family-membership-parent-adds-child/00-overview.md`](../05-family-membership-parent-adds-child/00-overview.md) |
| Sibling REQ (pointers) | [`03-…`](../../requirements/03-family-roles-and-capability-matrix.md) · [`04-…`](../../requirements/04-dual-auth-wallet-supabase-user.md) · [`05-…`](../../requirements/05-family-membership-parent-adds-child.md) |
| As-is | [`../../../packages/core/src/roleGate/capabilities.js`](../../../packages/core/src/roleGate/capabilities.js) · [`decide.js`](../../../packages/core/src/roleGate/decide.js) · invite/actions callers |

**Split:** REQ-06 stays product-facing (capability × parent/child). This package is **how** §3 ids bind to runtime RoleGate via an **alias layer** — not NEW STORY/pkg/code; not a rewrite of REQ §3 under code ids.

**Functional vs tech:** §2–§3 / AC-C* = product; CatalogAlias + deny-always mint/deploy + coexistence = tech (interview).

## Target technical architecture of the focus

**Strategy (interview DP1-B):** keep ROLE-02 coarse `CAPABILITIES` as the RoleGate known set; introduce logical **CatalogAlias** so external/product surfaces may speak REQ-06 §3 ids; map → coarse (or deny) **before** `decide`.

```mermaid
flowchart LR
  caller[Caller_CLI_or_future_host]
  alias[CatalogAlias]
  gate[RoleGate_decide]
  actions[Core_actions]
  req06[REQ06_section3_SSOT]
  coarse[capabilities_js_coarse]
  req06 --> alias
  caller -->|section3_or_coarse| alias
  alias -->|coarse_or_deny| gate
  coarse --> gate
  gate -->|allow| actions
```

| Module (logical) | Responsibility |
|------------------|----------------|
| REQ-06 §3 | Product SSOT of capability ids and P/C/forbidden |
| CatalogAlias | Map §3 → coarse \| deny-always \| unmapped→deny; no second P/C matrix |
| RoleGate | Existing allow/deny + resource scope on **coarse** known ids |
| Deny-always | `token.mint` / `token.deploy` (AC-C05); keep `membership.change_role` |
| Callers | May stay on coarse (createInvite `family.members_settings`); new external = §3 via alias |

Siblings: [01-catalog-ssot-and-alias.md](./01-catalog-ssot-and-alias.md) · [02-rolegate-bind-and-forbidden.md](./02-rolegate-bind-and-forbidden.md) · [03-coexistence-and-verify.md](./03-coexistence-and-verify.md)

## Ownership / contracts (decided)

| Contract | Rule |
|----------|------|
| Product catalog | REQ-06 §3 only — do not copy full P/C table into this package |
| Alias map (tech SSOT) | Seed from REQ §0 divergence + §2 forbidden; unmapped = deny |
| Runtime enforce set | `capabilities.js` coarse ids + deny-always synthetics |
| Subject domain | Debt/Advance/Cashout rules remain REQ-01/02 — alias is role control only |
| Bootstrap | Flow Present (AUTH); **not** a RoleGate capability id |
| Invite | Flow Present gated by `family.members_settings`; §3 `family.invite_member` aliases to that coarse id |
| Packaging / image | **N/A** for this focus (in-process; same as arch-03) |

## Runtime / packaging / verify / env

- **Runtime:** CatalogAlias + RoleGate in-process next to `packages/core` (arch-03 DP6).  
- **Packaging:** N/A («Git ownership ≠ image packaging» does not apply).  
- **Fail-closed:** missing actor, unknown/unmapped capability, role_denied, deny-always → no Action side effects.  
- **Verify (target):** unit alias map + RoleGate; production entry = same process path as actions — do not claim implemented CatalogAlias.  
- **Env:** none new for catalog bind.

## Coexistence with as-is

- Coarse frozen ids Present: [`capabilities.js:8-21`](../../../packages/core/src/roleGate/capabilities.js); comment ROLE-02 ≠ full REQ-06.  
- Unknown capability → deny: [`decide.js:42-44`](../../../packages/core/src/roleGate/decide.js).  
- `createInvite` uses `family.members_settings` — no invent `family.invite_member` id.  
- Actions wire coarse caps via `runWithRoleGate`.  
- Full detail: sibling `03-coexistence-and-verify.md`.

## Open questions

- U1: Criteria/timing for unmapped (`advance.*`, `family.overview`, …) → alias row or selective fine expand.  
- U2: Physical MCP/host entry (OOS REQ §4).  
- U3: Whether a later hybrid expand wave is needed after alias stabilizes.

## Explicit Not in this doc

NEW STORY keys · NEW pkg · P3 · product code · MCP/Skill implement · rewrite REQ §3 to code ids · invent Railway · invent new coarse ids beyond §0 closest Present · second full role matrix copy.
