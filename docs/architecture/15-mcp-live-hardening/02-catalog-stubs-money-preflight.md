# Catalog alias, Soft stubs, money preflight

**UTC:** `2026-11-28T09:16:42Z` · slug `15-mcp-live-hardening` · Soft≠Live

## Advance unmapped (Q4 · H3)

**As-is:** `CatalogAlias` / seed marks advance tools unmapped (`isAdvanceUnmapped` or equivalent) → Live `advance.summary` deny even when debt twins exist.

**Target:**

1. Seed maps advance MCP tool ids → coarse capability **`family.journal`** (same coarse gate family as debt journal ops — do **not** invent `CAPABILITIES.ADVANCE`).
2. Drop / narrow blanket `isAdvanceUnmapped` for ids that are now mapped.
3. Mutating advance ops still go through confirm Phase A/B (doc 01).

Locus: `packages/core/src/roleGate/catalogAliasSeed.js` (+ any Soft MCP registry that mirrors seed). Soft≠Live: seed change requires Soft ship then Live redeploy.

## Soft stub retire (Q5 · H4)

**As-is:** Soft `PARENT_ONLY_MCP_TOOLS` (or probe stubs) remain on callable list → Live clients may hit stub/deny paths that look like product tools.

**Target:** Remove those stubs from the **callable** Live/Soft MCP tool list exposed to DualAuth parents. Residual: document in USER-MANUAL / skill that retired probes are gone — no silent re-add.

## Money config error (Q6 · U1 · H5)

**As-is:** Missing CAPY money env yields generic invoke/config failure (`EMCP_INVOKE` class) — operator cannot distinguish “bad money env” from “invoke bug”.

**Target:**

| Condition | Code |
|-----------|------|
| CAPY money / pool / payout env incomplete for a money tool | **`EMCP_CONFIG_MONEY`** |
| Auth / DualAuth fail | existing auth codes |
| Confirm missing on mutate | confirm path (doc 01) |
| Other invoke failure | existing `EMCP_*` (do not overload money) |

Preflight **before** side effects: if money tool selected and required env Absent → return `EMCP_CONFIG_MONEY` with short operator-facing hint (which var class missing — not secret values).

## Acceptance map

| AC | Arch obligation |
|----|-----------------|
| AC-H04 | `advance.*` not solely `unmapped_capability` when seed maps to `family.journal` |
| AC-H05 | Soft stubs Absent / separated from Action family tools |
| AC-H06 | Money miss → `EMCP_CONFIG_MONEY` |

## Limits files vs money preflight (MHARD-05 footnote)

| Signal | Meaning |
|--------|---------|
| `EMCP_CONFIG_MONEY` | CAPY money / pool / payout **env** incomplete for a money-class tool (this doc §Money config error). |
| `EDEBT_LIMITS` / advance limits loader errors | **Limits JSON** missing or invalid on disk (`config/*-limits.json` or explicit `limitsPath`) — may be **Absent on Live image**; document in [`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md). |
| Operator order | Bearer / DualAuth (arch-03 Bearer wipe residual) **before** limits residual interpretation (G-OPS-01). |

Soft≠Live: fixing money preflight codes (MHARD-03) **does not** imply Live limits files Present or Pass.

## Explicit not here

Invent new capability enum · rewrite full catalog taxonomy · change DualAuth algorithm · invent Live limits Pass from footnote alone
