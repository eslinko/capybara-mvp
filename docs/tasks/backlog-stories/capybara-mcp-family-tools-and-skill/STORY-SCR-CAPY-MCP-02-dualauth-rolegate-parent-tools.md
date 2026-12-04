# STORY-SCR-CAPY-MCP-02 — DualAuth → RoleGate on tools; parent-only

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done (P3 2026-11-27T21:53:33Z) · gate PASS · OPEN=0 · Soft≠Live · await OP P4 · source retained
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) §4 · AC-M02 M03 M05 M08
- **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md`](../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md)
- **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) C4–C7
- **Depends:** MCP-01
- **Blocks:** MCP-03, MCP-06
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T21:27:20Z`
- **Deepened:** `2026-11-27` (tech solution + subtasks)
- **P1.3 picks:** gate order DualAuth → parent assert → CatalogAlias→RoleGate · error map like probe (401/403/503)

## Scope
- Every privileged/mutating MCP tool call: **DualAuthGate → CatalogAlias → RoleGate** before action.
- Unauthenticated call → **deny** (AC-M02).
- In-scope tools require **parent** membership (AC-M03); role from membership SoT, not Skill text.
- Child tool grants **Absent** this REQ (AC-M05).
- Chat / client-claimed role cannot bypass ACL (AC-M08).

## Out of scope
- Fine AC-C02 child matrix Done · invent REQ-08 Accepted
- Tool body / Action invoke (MCP-03/04)
- Child MCP later wave

## Technical solution

Reuse host gated HTTP etalon ([`capabilityProbe.js`](../../../../host/capabilityProbe.js) · invite parent check).

1. On each tool entry (inside MCP runtime from MCP-01): `extractBearerToken(req)` ([`authHttp.js` L672–677](../../../../host/authHttp.js)) → `dualAuthGate({ bearer, sessionStore, config, membershipStore, … })`.
2. Explicit **`allowed.membership.role === 'parent'`** (same spirit as invite create); else `EROLEGATE_DENY` / 403.
3. Then `runWithCatalogAliasThenRoleGate({ actor, capabilityId, resourceScope?, familyMemberships? }, fn)` — capability from tool_id → REQ-06 / catalog alias map (seed Present for debt/advance prefixes).
4. `void` any `clientClaimedRole` / body.role — never trust Skill text (AC-M08).
5. Error map Soft: `EAUTH_ENV_MISSING`→503 · `EAUTH_DUAL_DENY`→401 · `EROLEGATE_*`→403 (probe `mapProbeError` L56–70).
6. Child tools: **not registered** (AC-M05); negative unit that child Bearer cannot run parent tools.
7. Live founder/child ACL Residual → honesty MCP-07; do not invent REQ-08 Accept.

## Verified current state
- DualAuth Soft Present — [`../../../../packages/core/src/auth/dualAuthGate.js`](../../../../packages/core/src/auth/dualAuthGate.js); host [`authHttp.js`](../../../../host/authHttp.js)
- Probe gate Soft Present — [`capabilityProbe.js`](../../../../host/capabilityProbe.js) L133–169 (`dualAuthGate` then `runWithCatalogAliasThenRoleGate`)
- CatalogAlias seed Soft Present — `packages/core/src/roleGate/catalogAliasSeed.js` (`debt.*`, `advance.*` prefixes)
- Live ACL evidence: **Residual** — [`../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md)
- MCP gated tools: **Absent**

## Acceptance Criteria
- [x] Unauth tool invocation denied (AC-M02) Soft unit
- [x] Gate order DualAuth → CatalogAlias → RoleGate; parent required (AC-M03) Soft
- [x] No child tool grants registered (AC-M05)
- [x] Negative: client/chat privilege claim does not grant (AC-M08)
- [x] Live Pass not invented — residual honesty → MCP-07

## Точки в коде
- [`../../../../host/authHttp.js`](../../../../host/authHttp.js) — `extractBearerToken` L672–677
- [`../../../../host/capabilityProbe.js`](../../../../host/capabilityProbe.js) — gate order etalon
- [`../../../../packages/core/src/auth/dualAuthGate.js`](../../../../packages/core/src/auth/dualAuthGate.js)
- [`../../../../packages/core/src/roleGate/runWithCatalogAliasThenRoleGate.js`](../../../../packages/core/src/roleGate/runWithCatalogAliasThenRoleGate.js)
- MCP compose MCP-01 (`host/mcp/`) — Absent until implement

## Dependencies
MCP-01

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Bearer + DualAuth on tool entry | `extractBearerToken` → `dualAuthGate`; unauth deny AC-M02 |
| t02 | Parent assert + CatalogAlias→RoleGate | role===parent; map tool_id→capability. **Arch:** [`01-…`](../../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md) |
| t03 | Ignore clientClaimedRole | `void` body/chat role claims (AC-M08) |
| t04 | Child empty + deny units | No child tools in registry; child Bearer denied Soft |
| t05 | Error map 401/403/503 | Align with probe `mapProbeError` |

## Validation Gate
- Soft unit negative/positive auth paths
- Live ACL residual documented; ≠ invent REQ-08 Accept

## Handoff
P3 Execute Done `2026-11-27T21:53:33Z` · tip pkg-000107 · gate PASS · npm 624 · Soft≠Live · await OP P4 · source retained.
