# STORY-SCR-CAPY-MCP-08 — DualAuth Bearer MCP client (operator)

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator`
- **Epic:** `EPIC-SCR-CAPY-MCP` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) §7 / AC-M07–M08 footnote (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md) (+ trust note in [`01-components-mcp-transport-and-trust.md`](../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md)) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-AUTH-01**
- **Depends:** soft MCP-06 (thin Skill + Bearer) · soft MCP-02 (DualAuth→RoleGate)
- **Blocks:** MCP-10 / MCP-11 Live MCP reads (Bearer unlock)
- **Execution skill:** `javascript-pro` (docs-first Soft)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Operator runbook Soft: out-of-band Sign → `POST /auth/challenge` → `POST /auth/verify` → place DualAuth **Bearer** in Cursor MCP env/header (`Authorization: Bearer …`).
- Document fact Soft: Cursor `mcp_auth` ≠ host DualAuth parent Bearer; chat cannot grant role.
- Private keys — **never** in Skill / MCP client / chat payloads.
- Close organic path step C for operator family report Soft (unlock `debt.*` / `advance.*` / `payout.daily`).

## Human picture (operator auth — not MCP OAuth) Soft≠Live

**На пальцах:** MCP **не** логинит. Коннектор (web3 Sign, REQ-10) живёт **рядом**, out-of-band. Один раз получаешь Bearer на хосте и кладёшь в Cursor (`CAPY_MCP_BEARER_SECRET` / header в [`.cursor/mcp.json`](../../../../.cursor/mcp.json)). Дальше каждый MCP-вызов несёт этот Bearer → DualAuth → parent RoleGate. Чат роль **не** выдаёт.

**Не этот стори:** MCP tool «дай ссылку на коннектор» → редирект → callback с токеном в MCP. Такого tool в `FAMILY_MCP_TOOLS` **Absent** (`capybara/host/mcp/` — нет connector/redirect). Это был бы другой product wave (OAuth-like / invent auth tool) — см. Out of scope.

```mermaid
sequenceDiagram
  participant Op as Operator
  participant Conn as Connector_web3
  participant Host as Capybara_host
  participant Cursor as Cursor_MCP_client
  participant Mcp as Host_MCP

  Note over Op,Mcp: Phase A — out-of-band login Soft≠Live
  Op->>Conn: open Sign REQ-10
  Conn->>Host: POST /auth/challenge address
  Host-->>Conn: challengeId + message
  Conn->>Conn: wallet personal_sign no private key in chat
  Conn->>Host: POST /auth/verify challengeId + signature
  Host-->>Conn: Bearer session issueBearerSession
  Op->>Cursor: paste Bearer into CAPY_MCP_BEARER_SECRET mcp.json header

  Note over Op,Mcp: Phase B — MCP calls Bearer already Present
  Op->>Cursor: ask debt.summary etc
  Cursor->>Mcp: MCP Authorization Bearer /mcp
  Mcp->>Mcp: DualAuth validateBearer then parent RoleGate
  alt Bearer missing or invalid
    Mcp-->>Cursor: 401 EAUTH_SESSION_MISSING or EAUTH_DUAL_DENY
  else Bearer OK parent
    Mcp-->>Cursor: tool result Soft≠Live ≠ invent Live Pass
  end
```

Evidence: arch-13 DP5-A out-of-band ([`03-skill-bearer-…`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md)) · thin Skill ([`INSTRUCTIONS.md`](../../manuals/mcp-thin-skill/INSTRUCTIONS.md)) · [`.cursor/mcp.json`](../../../../.cursor/mcp.json) · `host/authHttp.js` `/auth/challenge|verify` · `host/mcp/` без connector redirect.

## Out of scope
- Invent new MCP auth tools · OAuth beyond Bearer · MCP→connector redirect/callback Soft · private keys in client · tip/pkg flip · host DualAuth code rewrite · invent Live DualAuth Pass / REQ-13 Accept · epic task-tree scaffold

## Verified current state (Code Facts)
- Cursor MCP config Soft: [`.cursor/mcp.json`](../../../../.cursor/mcp.json) → `Authorization: Bearer ${env:CAPY_MCP_BEARER_SECRET}` → `https://capybara-mvp.up.railway.app/mcp`.
- Thin Skill Soft: [`../../manuals/mcp-thin-skill/INSTRUCTIONS.md`](../../manuals/mcp-thin-skill/INSTRUCTIONS.md).
- Host gate Soft: DualAuth → parent RoleGate — [`../../manuals/MCP-TOOLS-REFERENCE.md`](../../manuals/MCP-TOOLS-REFERENCE.md) §1 · MCP-02 Done Soft.
- Auth HTTP Soft Present: [`../../../../host/authHttp.js`](../../../../host/authHttp.js) `/auth/challenge` · `/auth/verify`.
- Observed Soft symptom (gap report): MCP tools → `401` / `EAUTH_DUAL_DENY` / `EAUTH_SESSION_MISSING` without Bearer.
- Soft≠Live: docs Soft ≠ invent Live Bearer session Pass.

## Acceptance Criteria
- [ ] AC-M08-01: Operator Bearer refresh runbook Present Soft (Sign → challenge → verify → env/header) with path anchors
- [ ] AC-M08-02: Docs state Cursor `mcp_auth` ≠ DualAuth Bearer Soft; chat cannot bypass RoleGate Soft
- [ ] AC-M08-03: Keys-never restated Soft (no `PARENT_*` / child / deployer keys in client)
- [ ] AC-M08-04: Soft≠Live · this story alone ≠ invent Live DualAuth Pass / REQ-13 Accepted

## Nested tech
- Extend arch-13 [`03-skill-bearer-packaging-verify-residual.md`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md): Cursor MCP client Bearer refresh path Soft; `mcp_auth` ≠ DualAuth honesty Soft.
- Optional trust footnote in [`01-components-mcp-transport-and-trust.md`](../../architecture/13-mcp-family-tools-and-skill/01-components-mcp-transport-and-trust.md): client header must carry host DualAuth Bearer Soft.
- REQ-13 §7 footnote only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | Bearer refresh runbook Soft | Target: intermediary/bootstrap or thin-skill docs Soft · name≠create `docs/manuals/prompts/mcp-intermediary-bootstrap.md` until OP/P3 |
| t02 | Cursor mcp.json + thin-skill honesty Soft | [`.cursor/mcp.json`](../../../../.cursor/mcp.json) · [`mcp-thin-skill/INSTRUCTIONS.md`](../../manuals/mcp-thin-skill/INSTRUCTIONS.md) |
| t03 | Arch-13/03 extend Soft | [`03-skill-bearer-packaging-verify-residual.md`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md) |
| t04 | Soft≠Live residual note Soft | Gap G-AUTH-01 · ≠ invent Live Pass |

## Validation Gate (when implemented)
- [ ] t01–t04 Done Soft · AC-M08-01…04 Soft PASS
- Soft≠Live · do **not** claim Live DualAuth Pass / REQ-13 Done from docs alone

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained Soft.
