# MCP DualAuth Bearer refresh — operator runbook (Soft≠Live)

**Story:** STORY-SCR-CAPY-MCP-08 · closes gap **G-AUTH-01** organic path step **C** Soft≠Live.  
**≠ invent** Live DualAuth Pass / REQ-13 Accepted from docs alone.

## Symptoms (without Bearer)

MCP tools return `401` / `EAUTH_DUAL_DENY` / `EAUTH_SESSION_MISSING` — see [`../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../analysis/gaps-mcp-operator-family-report-2026-12-04.md) G-AUTH-01.

## Phase A — out-of-band login (not MCP OAuth)

1. **Sign (REQ-10):** open wallet/Connector with Capybara family address; use personal_sign — **no private keys in chat or Skill**.
2. **`POST /auth/challenge`** — host [`../../host/authHttp.js`](../../host/authHttp.js) (identity edge Present Soft≠Live).
3. **`POST /auth/verify`** with `challengeId` + signature → host issues **Bearer** session (`issueBearerSession` class).
4. Copy Bearer **once**; do not paste into model prompts as authority.

## Phase B — place Bearer in Cursor MCP client

| Surface | Action |
|---------|--------|
| Cursor env | Set `CAPY_MCP_BEARER_SECRET` locally (never commit). |
| [`.cursor/mcp.json`](../../../.cursor/mcp.json) | `Authorization: Bearer ${env:CAPY_MCP_BEARER_SECRET}` → `https://<HOST>/mcp` |
| Thin Skill | [`mcp-thin-skill/mcp-client.config.json`](./mcp-thin-skill/mcp-client.config.json) secret slot · [`INSTRUCTIONS.md`](./mcp-thin-skill/INSTRUCTIONS.md) |

Bearer wipe on redeploy is **expected UX** (arch-13 §Skill) — repeat Phase A.

## Phase C — unlock family reads (after Bearer Present)

Organic path continues: `debt.summary` · `advance.summary` · `payout.daily` **preview** (no `confirm_token` invent) — see gap report §4.

## Honesty locks

- Cursor built-in **`mcp_auth`** ≠ host **DualAuth parent Bearer** — details [`CURSOR-MCP-DUALAUTH-HONESTY.md`](./CURSOR-MCP-DUALAUTH-HONESTY.md).
- Chat cannot bypass **RoleGate** (AC-M08).
- Keys never in client — [`mcp-thin-skill/KEYS-NEVER-CHECKLIST.md`](./mcp-thin-skill/KEYS-NEVER-CHECKLIST.md).

## Verify (Soft)

```bash
rg -n "auth/challenge|CAPY_MCP_BEARER" capybara/docs/manuals/
cd capybara && npm test -- --grep MCP-08
```