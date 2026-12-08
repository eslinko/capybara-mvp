# Cursor MCP client vs host DualAuth (Soft≠Live)

**AC-M08-02** · **≠ invent** Live DualAuth Pass.

## Facts

| Mechanism | What it is | Grants parent RoleGate? |
|-----------|------------|-------------------------|
| Cursor **`mcp_auth`** / connector OAuth UX | IDE-managed MCP login surface | **No** — ≠ host DualAuth Bearer |
| Host **`POST /auth/challenge` + `/auth/verify`** | Capybara identity edge ([`../../host/authHttp.js`](../../host/authHttp.js)) | Issues **Bearer** for DualAuth |
| MCP request **`Authorization: Bearer …`** | Header on `/mcp` Streamable calls | **Yes** when Bearer valid → DualAuth → parent RoleGate (MCP-02) |

Chat instructions, Skill text, or model role-play **cannot** bypass RoleGate (AC-M08).

## Operator pattern

1. Obtain Bearer **out-of-band** — [`MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`](./MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md).
2. Configure Cursor via **env secret** + [`.cursor/mcp.json`](../../../.cursor/mcp.json) — use `${env:CAPY_MCP_BEARER_SECRET}`, not inline keys or Bearer in repo.

**Absent product:** MCP tool that redirects to Connector and returns token in-band — **not** in `FAMILY_MCP_TOOLS` (MCP-08 Out of scope).