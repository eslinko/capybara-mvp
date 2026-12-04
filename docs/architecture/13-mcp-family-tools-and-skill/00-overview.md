# Target technical architecture — MCP family tools + thin Skill (Phase 4)

**UTC:** `2026-11-27T21:21:16Z`  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `13-mcp-family-tools-and-skill`  
**Mode:** system package (this overview + siblings)  
**Packaging pack:** applied (Git ownership ≠ image packaging — same Railway host image as REQ-07; MCP deps in image when composed)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) | Functional REQ (AC-M01…M10; tool catalog; parent-only; 51/52 forbid) |
| Story scope | **none** (0 STORY files in this run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-13-mcp-family-tools-and-skill-2026-11-27.md`](../../analysis/zeya888.target-tech-arch-interview-13-mcp-family-tools-and-skill-2026-11-27.md) |
| Sibling arch | [`../07-railway-family-host/00-overview.md`](../07-railway-family-host/00-overview.md) · [`../08-identity-http-edge-on-host/00-overview.md`](../08-identity-http-edge-on-host/00-overview.md) · [`../06-role-scoped-capability-catalog/00-overview.md`](../06-role-scoped-capability-catalog/00-overview.md) · [`../12-postgres-family-identity-and-journals/00-overview.md`](../12-postgres-family-identity-and-journals/00-overview.md) |
| Sibling REQ (consume / OOS) | [`07-…`](../../requirements/07-railway-family-host.md) · [`08-…`](../../requirements/08-identity-http-edge-on-host.md) · [`06-…`](../../requirements/06-role-scoped-capability-catalog.md) · [`12-…`](../../requirements/12-postgres-family-identity-and-journals.md) · USER-MANUAL [`../../manuals/USER-MANUAL.md`](../../manuals/USER-MANUAL.md) · deferred roles [`../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md) |
| As-is | Host `npm start` Present · DualAuth Soft Present · MCP server **Absent** · Skill pack **Absent** · CLI [`../../../cli/capybara.js`](../../../cli/capybara.js) · router [`../../../packages/core/src/CapybaraRouter.js`](../../../packages/core/src/CapybaraRouter.js) |

**Split:** REQ-13 stays product-facing (which tools, parent allow, keys never in chat). This package is **how** MCP attaches to the same host, wraps core/CLI semantics, confirms reality, and packages into the Railway image — not NEW STORY/pkg/code.

**Functional vs tech:** AC-M* + §3 catalog = product; in-process HTTP MCP, router wrap, two-phase confirm, Bearer-in-Skill-secret, enable fail-closed = tech (interview auto UX/elegance).

## Target technical architecture of the focus

**In-process MCP on family host** (interview DP1-A · DP2-A): same Node process as `createHostServer` / `npm start`; remote-capable **HTTP/SSE (Streamable) MCP** transport; every privileged tool call: **DualAuthGate → CatalogAlias → RoleGate → core action path** (prefer `CapybaraRouter` / `@capybara/core`, not subprocess CLI, not parallel Express money API). Thin ChatGPT Skill = MCP client + operator UX only (no privilege).

```mermaid
flowchart TD
  skill[Thin_Skill_or_MCP_client]
  health[GET_health]
  auth["/auth_Bearer_session"]
  mcp[MCP_HTTP_SSE_surface]
  dual[DualAuthGate]
  alias[CatalogAlias]
  role[RoleGate]
  router[CapybaraRouter_core_actions]
  skill -->|Bearer_header| mcp
  skill -.->|login_out_of_band| auth
  mcp --> dual
  dual --> alias
  alias --> role
  role --> router
  health -.->|open_no_auth| health
```

| Module (logical) | Responsibility |
|------------------|----------------|
| Host compose | Mount MCP when enabled; share process with health + identity edge |
| MCP HTTP/SSE surface | Remote Skill/agent tool calls; candidate path `/mcp` (name ≠ create — TBD implement) |
| Auth/ACL | DualAuth Bearer required; parent membership; chat text ≠ privilege |
| Tool handlers | Map REQ §3 `tool_id` → same semantics as USER-MANUAL / CLI actions 0–4, 6, 7 |
| Confirm | Reality money/settle/forgive/repay-class: two-phase preview → `confirm_token` |
| Skill (thin) | Client config + prompts; Bearer from operator secret; never private keys |
| Non-tools | 51/52 + browser mint not exposed; RoleGate deny-always Soft Present |

Siblings: [01-components-mcp-transport-and-trust.md](./01-components-mcp-transport-and-trust.md) · [02-tools-router-wrap-and-confirm.md](./02-tools-router-wrap-and-confirm.md) · [03-skill-bearer-packaging-verify-residual.md](./03-skill-bearer-packaging-verify-residual.md)

## Ownership / contracts (decided)

| Artifact class | Owner |
|----------------|-------|
| Host MCP module + core wrap | Git (`capybara/host/…`, `packages/core`) |
| MCP SDK runtime deps | Railway **image** (packaged with `npm start` entry — not “src-only” proof) |
| Secrets (`PARENT_*`, deployer, Bearer secret) | Railway / local `.env` — **not** Git · **not** Skill prompts |
| Thin Skill pack / MCP client config | Git (docs or skill path TBD) — privilege **none** |
| Journals | Same logical ledgers as CLI; Postgres primary when REQ-12 Accepted (Soft≠Live) |
| ChatGPT / external MCP client | External |

| Contract | Rule |
|----------|------|
| Process | Same Railway Capybara host family as REQ-07/08 — no second money microservice |
| Transport | HTTP/SSE (Streamable) for remote Skill; stdio-only = not MVP target |
| Gate order | DualAuthGate → CatalogAlias → RoleGate → action |
| Mode | `CAPY_MODE` mock default safe; `gfl_reality` + explicit confirm |
| Keys | Never in Skill/client payloads (AC-M07) |
| Login ≠ money | Wallet Bearer ≠ on-chain custody |

## Runtime / packaging / verify / env / deploy-residual

See [03-skill-bearer-packaging-verify-residual.md](./03-skill-bearer-packaging-verify-residual.md). Summary: packaging pack **applied**; MCP compose in same image as host entry; surface **fail-closed** unless explicit enable env; Soft unit ≠ Phase 4 Done; Live = production host tool Pass + DualAuth (AC-M09).

## Coexistence with as-is

- CLI SSOT semantics: [`../../../cli/capybara.js`](../../../cli/capybara.js) → `router.route(action)` — MCP must not fork money math.  
- Host entry: [`../../../host/start.js`](../../../host/start.js) → `createHostServer` — MCP Absent today.  
- Identity edge Soft Present: [`../../../host/authHttp.js`](../../../host/authHttp.js).  
- RoleGate deny-always Soft Present (`packages/core/src/roleGate/`).  
- REQ-08 Live founder/child ACL evidence Residual — MCP Live depends; do not invent Accept.  
- Child MCP tools / Miguel / 51–52 as tools = OOS (REQ-13 §8).

## Open questions

- U1: MCP URL path — **locked** `/mcp` (OP `2026-11-27`); MCP SDK package/version still TBD implement.  
- U2: `confirm_token` store — **locked** RAM TTL (OP); exact TTL seconds TBD P1.3.  
- U3: Enable env — **locked** `CAPY_MCP_ENABLED=1` (OP).  
- U4: Whether deep Skill store packaging needs a later sibling REQ.  
- U5: Live ACL residual timing vs first MCP Live Pass (REQ-08 deferred evidence).

## Explicit Not in this doc

NEW STORY keys · NEW pkg · P3 · product/MCP code · invent JSON Schema field names beyond REQ §3 tool_ids · invent REQ-08/12 Accept · child tool grants.
