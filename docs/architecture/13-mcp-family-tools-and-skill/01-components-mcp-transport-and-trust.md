# 01 — Components, MCP transport, trust boundaries

**UTC:** `2026-11-27T21:21:16Z`  
**Package:** [`00-overview.md`](./00-overview.md)  
**Inputs:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) §2 Host · §4 Auth · §5 Runtime · interview DP1–DP2 · DP5–DP7

## Components (target)

| Component | Boundary | Trust |
|-----------|----------|-------|
| Thin Skill / MCP client | External | No privilege; may hold **Bearer secret** only (operator-supplied). Cursor: env `CAPY_MCP_BEARER_SECRET` + header — `mcp_auth` ≠ DualAuth ([`../../manuals/CURSOR-MCP-DUALAUTH-HONESTY.md`](../../manuals/CURSOR-MCP-DUALAUTH-HONESTY.md)) |
| `GET /health` | Host | Open; no DualAuth; no secrets in body (REQ-07/08 class) |
| `/auth/*` identity edge | Host | Issues/validates Bearer (REQ-08 Soft Present) |
| MCP HTTP/SSE surface | Host (same process) | Requires DualAuth before tools; enable fail-closed |
| DualAuthGate → CatalogAlias → RoleGate | In-process core | Membership role = SoT; chat wording ≠ grant |
| Core actions / `CapybaraRouter` | In-process core | Money + journals semantics SSOT with CLI |
| Railway env | External to Git | Private keys server-side only |

## Transport (decided)

- **Remote HTTP/SSE (Streamable) MCP** on the same host as family HTTP (interview **DP2-A**).  
- Rationale: ChatGPT Skill / cloud agent UX; stdio-only does not close Phase 4 Skill client.  
- Candidate mount path `/mcp` — **name ≠ create**; exact path = implement Unknown (U1).  
- Sidecar MCP service **rejected** (tension/conflict with REQ §2 «no second money microservice»).

## Trust rules

1. Unauthenticated tool call → **deny** (AC-M02).  
2. Authenticated but non-parent membership → **deny** for in-scope tools this REQ (AC-M03 · parent-only).  
3. Skill prompts / model text cannot escalate capability (AC-M08 / AC-C06 class).  
4. Private keys never travel in MCP args or Skill config (AC-M07).  
5. `/health` remains ungated; MCP surface is **not** health.

## As-is coexistence

| Seam | State | Cite |
|------|-------|------|
| Host listen / compose | Present | `host/start.js` → `createHostServer` |
| Auth HTTP | Soft Present | `host/authHttp.js` |
| MCP module | **Absent** | REQ-13 §0 / §10 |
| DualAuth / RoleGate | Soft Present | REQ-08 / REQ-06; Live ACL Residual documented |

## Not in this sibling

Tool arg schemas · confirm_token store design detail beyond two-phase rule · NEW STORY.
