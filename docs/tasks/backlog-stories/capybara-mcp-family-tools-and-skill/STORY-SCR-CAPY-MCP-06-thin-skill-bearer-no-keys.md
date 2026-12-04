# STORY-SCR-CAPY-MCP-06 — Thin Skill + Bearer; keys never

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft (P3 `2026-11-27T22:23:42Z` · pkg-000111 · gate PASS · source retained) · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) §7 · AC-M07 M08
- **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md)
- **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) C13–C14
- **Depends:** MCP-02
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T21:27:20Z`
- **Deepened:** `2026-11-27` (tech solution + subtasks)
- **P1.3 picks:** pack path `capybara/docs/manuals/mcp-thin-skill/` · MCP URL `…/mcp` · Bearer secret only

## Scope
- Thin ChatGPT Skill / MCP client pack: server URL (`/mcp`), operator UX prompts (may reuse USER-MANUAL P1/P2 patterns).
- Operator obtains **Bearer** via existing `/auth` (REQ-08/10) out-of-band; places Bearer in Skill secret / MCP auth header.
- Privilege **none** in Skill — all authority server-side (AC-M08 class).
- **Never** embed `PARENT_*` / child / deployer private keys in Skill prompts or client payloads (AC-M07).

## Out of scope
- Deep Skill store packaging (optional later sibling REQ)
- Custody of keys inside ChatGPT
- Invent long-lived OAuth beyond Bearer

## Technical solution

1. Logical pack root: **`capybara/docs/manuals/mcp-thin-skill/`** (name ≠ create until this story implement) — instructions + MCP client config pointing at host **`/mcp`** + secret slot for Bearer.
2. Operator flow: Connector/wallet Sign → `/auth/challenge|verify` → Bearer → paste into Skill secret → MCP calls with `Authorization: Bearer` (MCP-02 enforces DualAuth).
3. Skill prompts: operator UX only (USER-MANUAL P1/P2 reuse OK); **must state** chat cannot grant role (AC-M08).
4. Checklist / assert: pack text contains **no** `PARENT_PRIVATE_KEY` / child keys / deployer keys (AC-M07).
5. Deep Skill store packaging = deferred sibling REQ honesty (REQ-13 §7) — not blocking Phase 4 start.

## Verified current state
- Skill pack: Soft Present `docs/manuals/mcp-thin-skill/`
- Auth Bearer Soft Present — [`../../../../host/authHttp.js`](../../../../host/authHttp.js)
- Money keys: server `.env` only (REQ-07)
- MCP path lock: `/mcp` (OP); enable `CAPY_MCP_ENABLED=1` (MCP-01)

## Acceptance Criteria
- [x] Thin Skill/MCP client config Present Soft (points at `/mcp`; Bearer secret slot)
- [x] Pack/review assert: no private keys required in client payloads (AC-M07)
- [x] Docs state chat cannot bypass RoleGate (AC-M08)
- [x] Deep packaging deferred honesty (not blocking Phase 4 start)

## Точки в коде
- Soft Present: `capybara/docs/manuals/mcp-thin-skill/`
- Soft unit: `tests/unit/mcp06-thin-skill-bearer-no-keys.test.js`
- Auth login out-of-band: `/auth/*` Present Soft
- Arch: [`03-skill-bearer-packaging-verify-residual.md`](../../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md)

## Dependencies
MCP-02

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Thin pack structure | `docs/manuals/mcp-thin-skill/` instructions + MCP client config skeleton |
| t02 | Bearer UX + `/mcp` URL | Out-of-band login → secret; URL path `/mcp` |
| t03 | Keys-never checklist | Review assert no private keys in pack (AC-M07) |
| t04 | Deep Skill deferred note | Document later sibling REQ; not blocking |

## Validation Gate
- Pack content review Soft · no keys · Bearer UX documented
- Soft≠Live: pack Soft ≠ Phase 4 Done (MCP-07)

## Handoff
P3 Execute Done `2026-11-27T22:23:42Z` · tip pkg-000111 · gate PASS · Soft≠Live · await OP P4 · source retained · ≠ invent Phase 4 Done.
