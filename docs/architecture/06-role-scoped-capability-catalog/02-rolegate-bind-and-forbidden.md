# RoleGate bind order and forbidden ids

**Package:** [`00-overview.md`](./00-overview.md)  
**REQ:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) §2–§3, AC-C02…C05  
**Interview:** DP2-A, DP4-A  
**RoleGate placement:** [`../03-family-roles-and-capability-matrix/02-rolegate-and-enforcement.md`](../03-family-roles-and-capability-matrix/02-rolegate-and-enforcement.md)

## Bind order (target)

```text
resolve ActorContext
  → CatalogAlias(capabilityId)     # §3 → coarse | deny-always | unmapped
  → RoleGate.decide(actor, coarseId, resourceScope)
  → allow | deny
allow → Action.execute (subject rules REQ-01/02 still apply)
deny  → fail-closed; no side effects
```

Do **not** put the only ACL at a future MCP edge while leaving CLI ungated (arch-03 / REQ-03 one-contract).

## After alias: existing gate semantics

As-is `decide` (target preserves):

- missing actor / capability → deny  
- `membership.change_role` → deny (`ROLE_MUTATION_CAPABILITY`)  
- unknown coarse → deny  
- `roleAllowsCapability` false → deny  
- optional resourceScope ⊆ ActorContext allowed set  

CatalogAlias runs **before** `isKnownCapability` so §3 ids are not rejected as unknown before map.

## Deny-always (AC-C05)

| Id | Rule |
|----|------|
| `token.mint` | Always deny for parent and child in family product |
| `token.deploy` | Always deny for parent and child in family product |
| `membership.change_role` | Already Present deny-always (ROLE) |

Prefer explicit deny-always over “hope they stay unknown” so AC-C05 is enforceable if someone passes the id.

## Child / parent product locks (via coarse after alias)

Alias does not invent new allow rows. Product locks from REQ §2 land on coarse `ALLOW_BY_ROLE`, e.g.:

- pool out / members settings → parent-only coarse rows  
- child debt repay / history self → allowed where coarse already true; **subject** sufficiency = REQ-01  

Fine-grained “child may repay but not create” is **not** fully expressed by single coarse `debt` — gap stays honest (REQ §0); selective expand = Open U1/U3, not silent invent in this doc.

## Not in this doc

Express middleware · MCP tool wiring · invented HTTP routes · changing `ALLOW_BY_ROLE` values in code.
