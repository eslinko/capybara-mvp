# 03 — Skill + Bearer, packaging, env, verify, residual

**UTC:** `2026-11-27T21:21:16Z`  
**Package:** [`00-overview.md`](./00-overview.md)  
**Inputs:** REQ-13 §5 Image · §7 Skill · AC-M07/M09 · interview DP5–DP8 · packaging pack

## Skill + Bearer (decided)

**Operator obtains Bearer via existing identity path** (REQ-08 `/auth` + REQ-10/Connector wallet proof) **out of band**, then places Bearer in Skill secret / MCP client auth header (interview **DP5-A**).

| Allowed in Skill | Forbidden in Skill |
|------------------|--------------------|
| MCP server URL · tool UX prompts · **Bearer** (ephemeral) | `PARENT_*` / child / deployer **private keys** |
| Operator instructions (P1/P2-style from USER-MANUAL) | Claiming role/capability in chat to bypass RoleGate |

Bearer wipe on redeploy remains **allowed** (REQ-12 ephemeral session carve-out) — re-login is expected UX, not a packaging defect.

### Cursor MCP client Bearer refresh (MCP-08 · REQ-13 §7 footnote)

Operator runbook Present Soft≠Live: [`../../manuals/MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`](../../manuals/MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md).

| Step | Surface |
|------|---------|
| Sign → challenge → verify | Out-of-band · `host/authHttp.js` |
| Place Bearer | Cursor `CAPY_MCP_BEARER_SECRET` + `.cursor/mcp.json` header · Thin Skill secret slot |
| MCP calls | `Authorization: Bearer` on `/mcp` → DualAuth → RoleGate |

**Honesty:** Cursor IDE `mcp_auth` ≠ host DualAuth parent Bearer — [`../../manuals/CURSOR-MCP-DUALAUTH-HONESTY.md`](../../manuals/CURSOR-MCP-DUALAUTH-HONESTY.md). Soft docs ≠ Live DualAuth Pass / REQ-13 Accepted alone.

### Operator web3 balance SSOT (MCP-09 · REQ-13 catalog footnote)

| Topic | Decision |
|-------|----------|
| MCP tool for balances | **Absent by design** — not in `FAMILY_MCP_TOOLS` |
| Operator read path | Out-of-band `eth_call` / cast / ethers `balanceOf` on children + `CAPY_POOL_ADDRESS` |
| Env | `CAPY_RPC_URL` · `CAPY_TOKEN_ADDRESS` · NETWORK wallet vars |
| Honesty | Fresh call required; stale dialog ≠ current; `NETWORK_SCANNER` ≠ SSOT sum |

Runbook: [`../../manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md`](../../manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md). Soft≠Live · ≠ invent MCP balance tool / Live balance Pass.

Deep Skill store packaging = optional **later sibling REQ** (REQ-13 §7) — not blocking this arch package.

## Packaging seam (mandatory — applied)

**Git ownership ≠ image packaging** (method note).

| Class | Owner | Rule |
|-------|-------|------|
| Source MCP compose + wrap | Git | Named paths Absent until create wave (REQ §10) |
| Runtime MCP SDK + host entry | **Railway image** | Same `npm start` / host process family as arch-07 |
| Secrets | Railway variables / `.env` | Not baked into image or Skill repo text |

Interview **DP6-A:** MCP module + deps ship in the **same** Capybara host image; not a second image/service; not «src tree only» outside packaged entry.

## Env / fail-closed (decided)

- MCP HTTP surface mounts only when an **explicit enable** env is set; otherwise fail-closed (absent or deny) — interview **DP7-A**.  
- Exact flag **name** = Unknown (U3) — do not freeze a literal as Done here.  
- Honor existing `CAPY_MODE`, DualAuth/Auth, journal, and money key env from REQ-07/08/12.  
- Tool errors / logs must not echo private keys.

## Verify surfaces (decided)

| Surface | Proves | ≠ Done alone |
|---------|--------|--------------|
| Unit / handler tests under src | Soft wiring | AC-M09 |
| `npm test` / REQ text | Soft | Phase 4 Done |
| **Production host entry** with MCP enabled + DualAuth | Live tool Pass evidence | Required for Done (path TBD — name ≠ create) |

## Deploy residual

- Soft Present (docs/arch/code later) ≠ Live Pass.  
- Evidence target named in REQ §10 (`docs/manuals/evidence/…`) **Absent** until create/evidence wave.  
- MCP Live Pass **honestly blocked** while REQ-08 founder/child ACL Live Residual remains open — do not invent Accept from this package.  
- Local substitute (stdio MCP / mock-only) ≠ remote Skill Live gate.

## Coexistence residual matrix

| Artifact | Soft | Live |
|----------|------|------|
| Host `/health` + `/auth` | Present | Host Present; ACL Live Residual |
| MCP tools | Absent | Absent |
| Thin Skill pack | Absent | Absent |
| CLI family actions | Present | Operator CLI coexistence |

## Not in this sibling

NEW STORY · invent enable-flag string as shipped contract · invent evidence file · code.
