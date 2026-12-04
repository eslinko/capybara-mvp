# EPIC-SCR-CAPY-MCP — MCP family tools + thin Skill (Phase 4)

> **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) (Draft)  
> **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../../architecture/13-mcp-family-tools-and-skill/00-overview.md)  
> **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) (**Approved** `2026-11-27T21:27:20Z`)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 4  
> **Materialized:** `2026-11-27T21:27:20Z`  
> **Deepened:** `2026-11-27` — stories have Technical solution + subtasks; **actionInvoker** lock; confirm TTL **300s**

## Goal

MCP tool surface on the same Railway Capybara host as REQ-07/08 so a thin Skill/MCP client can run USER-MANUAL actions **0–4, 6, 7** with DualAuth + parent RoleGate — without keys in chat, without exposing 51/52, without a second money microservice. Soft≠Live: unit ≠ Phase 4 Done.

**Tech lock (deepen):** `host/mcp/` compose · `@modelcontextprotocol/sdk` Streamable on `/mcp` · DualAuth→parent→RoleGate · **not** bare `router.route` (isolated env + Action ctor; avoid process.env races + `TTY_REQUIRED`) · `ConfirmTokenStore` RAM 300s · thin Skill under `docs/manuals/mcp-thin-skill/`.

## Stories

`01 → 02 → (03 ∥ 06) → 04 → 05 → 07` · operator-report Soft gaps Soft `08 → 11` Soft — see package INDEX. **name≠create** epic tree Soft.

| Key | Title | Status |
|-----|-------|--------|
| MCP-01 | Host MCP compose `/mcp` + enable + packaging | 🟢 Done Soft (pkg-000106) |
| MCP-02 | DualAuth→RoleGate on tools; parent-only | 🟢 Done Soft (pkg-000107) |
| MCP-03 | Tools 0–4 router wrap; 51/52 non-tools | Done Soft pkg-000108 |
| MCP-04 | Debt + advance tools + journals | Done Soft pkg-000109 |
| MCP-05 | CAPY_MODE + confirm_token RAM TTL | 🟢 Done Soft (pkg-000110) |
| MCP-06 | Thin Skill + Bearer; keys never | 🟢 Done Soft (pkg-000111) |
| MCP-07 | Live tool Pass honesty Soft≠Live | 🟢 Done Soft (Residual) |
| MCP-08 | DualAuth Bearer MCP client (operator) | 🔵 Todo · G-AUTH-01 |
| MCP-09 | Web3 child + pool balance operator SSOT | 🔵 Todo · G-BAL-01 |
| MCP-10 | Intermediary debt + advance compose | 🔵 Todo · G-LEDGER-01 |
| MCP-11 | payout.daily Phase-A preview fence | 🔵 Todo · G-PAY-01 |

## Operator / arch locks

| Topic | Decision |
|-------|----------|
| Process | In-process on same host (`npm start`) |
| Path | `/mcp` |
| Enable | `CAPY_MCP_ENABLED=1` else fail-closed |
| Auth | DualAuth Bearer → CatalogAlias → RoleGate; parent only |
| Wrap | `actionInvoker`: Action ctor / isolated env — **not** bare `router.route`; no Express money API fork |
| Confirm | Two-phase + `confirm_token` **RAM TTL 300s** (TTY paths incl. mock 2/3/6) |
| Module | `capybara/host/mcp/` (`mcpHttp` · `toolRegistry` · `actionInvoker` · `confirmTokenStore`) |
| Skill | Thin pack `docs/manuals/mcp-thin-skill/`; Bearer secret; no private keys |
| OOS | Child tools · Miguel · 51/52 as tools · deep Skill sibling REQ |

## Out of epic

Invent REQ-08/12 Accept · fine AC-C02 child matrix · Express CRUD revival · P3 invent beyond approved matrix.
