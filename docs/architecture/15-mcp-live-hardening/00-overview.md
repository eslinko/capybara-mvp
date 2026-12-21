# Target technical architecture — MCP Live hardening

**UTC:** `2026-11-28T09:16:42Z`  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `15-mcp-live-hardening`  
**Mode:** system package (this overview + siblings)  
**Packaging pack:** N/A (no new image deps; Soft MCP SDK already in host image)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) | Functional REQ (H1–H8 · FR-H01…H06 · AC-H01…H09) |
| Story scope | **none** (0 STORY files; REQ-15 backlog Absent) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md`](../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md) |
| Parent arch | [`../13-mcp-family-tools-and-skill/00-overview.md`](../13-mcp-family-tools-and-skill/00-overview.md) · [`02-tools-router-wrap-and-confirm.md`](../13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) |
| Journals depend | [`../14-live-journals-supabase-cutover/00-overview.md`](../14-live-journals-supabase-cutover/00-overview.md) · REQ-14 / JCUT |
| Sibling | catalog [`../06-role-scoped-capability-catalog/00-overview.md`](../06-role-scoped-capability-catalog/00-overview.md) |

**Split:** REQ-15 stays product-facing (what Live smoke must fix). This package is **how** Soft MCP host wires Phase A/B, read-only carve-out, advance alias, stub retire, money error — not NEW STORY/pkg/code.

**Level:** Mixed functional+tech · packaging N/A.

## Target technical architecture of the focus

Close Live MCP wire gaps on the Soft Present `host/mcp/*` surface so a parent DualAuth client can: see Phase A confirm fields; complete Phase B with schema `confirm_token`; read `debt.summary`/`show` (and advance twins) without token; call `advance.*` without `unmapped_capability`; get `EMCP_CONFIG_MONEY` when CAPY money env incomplete; after REQ-14/JCUT, use Postgres journal SoT (consume, not re-implement).

```mermaid
flowchart TD
  client[MCP_client]
  mcpHttp[mcpHttp_JSON]
  invoker[executeFamilyAction]
  registry[toolRegistry_debtOp]
  alias[CatalogAlias_advance]
  client -->|"mutating no token"| mcpHttp
  mcpHttp -->|"Phase A top-level token"| client
  client -->|"confirm_token Phase B"| mcpHttp
  mcpHttp --> invoker
  invoker -->|"read-only via debtOp/advanceOp"| registry
  invoker --> alias
```

## Operator locks (interview · recommendations accepted · Unknowns A/A/A)

| ID | Lock |
|----|------|
| Q1 | Confirm need by `debtOp`/`advanceOp`: `summary`\|`show` = no token |
| Q2 | Phase A JSON: top-level `needs_confirm`, `confirm_token`, `preview` |
| Q3 | `confirm_token`/`confirmToken` only on mutating tool schemas |
| Q4 | Advance seed → coarse `family.journal`; drop blanket `isAdvanceUnmapped` for mapped ids |
| Q5 | Retire Soft `PARENT_ONLY_MCP_TOOLS` probes from callable list |
| Q6 | Distinct money-config error code |
| Q7 | Journals AC-H07 → consume REQ-14/JCUT |
| Q8 | Bearer wipe = residual honesty |
| Q9 | Evidence target path U3 |
| Q10 | Packaging N/A |
| U1 | Error code string **`EMCP_CONFIG_MONEY`** |
| U2 | Preview = `toolId`, `action`, `previewHash` (+ light args e.g. wallet/op); not full isolatedEnv dump |
| U3 | Evidence `docs/manuals/evidence/live-mcp-hardening-pass-result.md` (Absent until Pass) |

## Ownership / contracts

| Artifact | Ownership |
|----------|-----------|
| Soft MCP host code | Git `host/mcp/*` Present Soft≠Live |
| CatalogAlias seed | Git `packages/core/src/roleGate/catalogAliasSeed.js` |
| Confirm token store | Soft RAM TTL Present (MCP-05); unchanged durable policy |
| Journal SoT | REQ-14/JCUT / Supabase |
| Evidence | Operator manuals/evidence — name ≠ create until Pass |

## Siblings

| Doc | Concern |
|-----|---------|
| [`01-confirm-wire-and-read-only-carveout.md`](./01-confirm-wire-and-read-only-carveout.md) | Phase A/B · debtOp carve-out · schema |
| [`02-catalog-stubs-money-preflight.md`](./02-catalog-stubs-money-preflight.md) | Advance alias · stub retire · `EMCP_CONFIG_MONEY` |
| [`03-verify-residual-coexistence.md`](./03-verify-residual-coexistence.md) | JCUT depend · Bearer · evidence · Soft≠Live |
| [`04-runtime-image-host-e2e-orphan-disposition.md`](./04-runtime-image-host-e2e-orphan-disposition.md) | Image inspect · host FS · local MCP e2e · orphan disposition · Soft≠Live |
| [`05-daily-payout-persist-lpost-plan.md`](./05-daily-payout-persist-lpost-plan.md) | Batch migrate plan vs runtime single-event persist · LPOST-02 lock · Soft≠Live |
| [`../17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md) | repay-settled amount/kind roundtrip · LPOST-15 code seam · MHARD-15 local mock revalidate · Soft≠Live |

## Explicit not in this doc

NEW STORY/pkg/P3 · durable Bearer · invent `CAPABILITIES.ADVANCE` · REQ-14 import/inject bodies · Skill pack rewrite
