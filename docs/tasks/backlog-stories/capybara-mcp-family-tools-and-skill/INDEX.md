# Package INDEX — capybara-mcp-family-tools-and-skill

**Epic:** [EPIC-SCR-CAPY-MCP.md](EPIC-SCR-CAPY-MCP.md)
**Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md)
**Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../../architecture/13-mcp-family-tools-and-skill/00-overview.md)
**Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) (**Approved**)
**Materialized:** `2026-11-27T21:27:20Z`
**Deepened:** `2026-11-27` — Technical solution + subtasks on MCP-01…07 · **actionInvoker** lock (no bare `router.route` / no process.env mutate) · confirm TTL **300s**

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| MCP-01 | Host MCP compose `/mcp` + enable + packaging | 🟢 Done (pkg-000106 · P3) | — |
| MCP-02 | DualAuth→RoleGate on tools; parent-only | 🟢 Done (pkg-000107 · P3) | MCP-01 |
| MCP-03 | Tools 0–4 router wrap; 51/52 non-tools | 🟢 Done (pkg-000108 · P3) | MCP-02 |
| MCP-04 | Debt + advance tools + journals | 🟢 Done (pkg-000109 · P3) | MCP-03 |
| MCP-05 | CAPY_MODE + confirm_token RAM TTL | 🟢 Done (pkg-000110 · P3) | MCP-03 |
| MCP-06 | Thin Skill + Bearer; keys never | 🟢 Done (pkg-000111 · P3) | MCP-02 |
| MCP-07 | Live tool Pass honesty Soft≠Live | 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · queue #6 Soft≠Live | MCP-01…06 · soft JCUT-05 Soft≠Live |
| MCP-08 | DualAuth Bearer MCP client (operator) | 🔵 Todo Soft≠Live (soft MCP-06/02 Done Soft≠Live · ready Soft≠Live) | soft MCP-06 · soft MCP-02 · gap G-AUTH-01 |
| MCP-09 | Web3 child + pool balance operator SSOT | 🔵 Todo Soft≠Live (docs SSOT Soft≠Live · ready Soft≠Live) | soft MCP-03 · soft MCP-07 · gap G-BAL-01 |
| MCP-10 | Intermediary debt + advance compose | 🔵 Todo Soft≠Live (docs compose Soft≠Live · money honesty soft JNORM-08/11 Soft≠Live) | soft MCP-04 · soft MCP-08 · soft JNORM-08 · soft JNORM-11 · gap G-LEDGER-01 |
| MCP-11 | payout.daily Phase-A preview fence | 🔵 Todo Soft≠Live (docs fence Soft≠Live · soft JCUT-06 Soft≠Live) | soft MCP-05 · soft MCP-08 · soft JCUT-06 · gap G-PAY-01 |

**Порядок:** `01 → 02 → (03 ∥ 06) → 04 → 05 → 07` · operator-report gaps: `08 → 09 → 10 → 11` (Soft≠Live · tip no flip).

**Operator locks:** `CAPY_MCP_ENABLED=1` · path `/mcp` · `confirm_token` RAM TTL **300s** · in-process same host · parent-only · 51/52 forbid · `host/mcp/` + `actionInvoker` (isolated env / Action ctor).  
**Residual SSOT Soft≠Live:** [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) Soft≠Live
