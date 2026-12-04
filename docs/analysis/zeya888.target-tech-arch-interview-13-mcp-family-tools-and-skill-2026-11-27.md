# Target tech-arch interview — 13 MCP family tools + thin Skill

**UTC:** `2026-11-27T21:21:16Z`  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `13-mcp-family-tools-and-skill`

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/13-mcp-family-tools-and-skill.md`](../requirements/13-mcp-family-tools-and-skill.md) |
| Arch root | [`../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../architecture/13-mcp-family-tools-and-skill/00-overview.md) |
| Story scope | **none** (0 STORY files) |

**Use case:** Target technical architecture for Phase 4 MCP tool surface + thin Skill on the existing Railway family host (DualAuth + RoleGate + CLI semantics) — without NEW STORY/pkg/code in this run.

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | REQ §1–3 product tools/roles; §4–7 auth/runtime/Skill; §5 path TBD; MCP Absent | Arch package primary; REQ stays product-facing |

## Decision log

Operator standing order this session: **auto-accept recommendations** (UX convenience + elegance + architectural consistency across host/auth/CLI); report each decision in dialog; do not stop between questions.

| ID | Question (summary) | Options analytics summary | Agent recommendation | Operator decision | Answer (verbatim / effective) |
|----|--------------------|---------------------------|----------------------|-------------------|-------------------------------|
| DP1 | Where MCP lives vs host | A in-process same host · B sidecar service · C stdio-only local | **A** — one deploy, shared DualAuth; B conflicts «no second money service»; C weak Skill | **accepted** (auto) | In-process on same Capybara host |
| DP2 | How remote Skill connects | A HTTP/SSE Streamable on host · B stdio-only · C separate MCP URL/service | **A** — ChatGPT remote UX; B tension Skill; C tension single-host | **accepted** (auto) | HTTP/SSE; path TBD (candidate `/mcp`) |
| DP3 | Execution seam | A wrap `CapybaraRouter`/core · B spawn CLI subprocess · C new Express money API | **A** — 1:1 semantics; B fragile; C conflicts REQ | **accepted** (auto) | Core/router wrap; no fork money API |
| DP4 | Reality confirm policy | A two-phase preview→confirm_token · B single `confirm:true` · C reality MCP forbidden | **A** — TTY analog + safer agent UX; B forgeable; C blocks Phase 4 money | **accepted** (auto) | Two-phase + confirm_token for reality money-class |
| DP5 | How Skill gets auth | A operator Bearer from `/auth` into Skill secret · B Skill holds private key · C invent OAuth/cookie | **A** — AC-M07; B conflicts keys; C invent/OOS | **accepted** (auto) | Bearer out-of-band; keys never in Skill |
| DP6 | Packaging | A MCP+SDK in same Railway image `npm start` · B src-only outside image · C separate MCP image | **A** — Git≠image; B deployability-gap; C second service | **accepted** (auto) | Same host image; packaging pack applied |
| DP7 | Env / expose | A enable-flag fail-closed · B always on if code present · C separate bind/port | **A** — safe default; B accidental expose; C tension | **accepted** (auto) | Explicit enable; flag name TBD |
| DP8 | Verify / residual / integration / privacy | Soft unit ≠ Done; Live = production host+DualAuth; compose beside auth; keys/privacy closed; child/51–52 OOS | **as stated** | **accepted** (auto) | F8–F12 closed per Phase 2 synthesis |

## Open Unknowns

- U1: Exact MCP URL path and MCP SDK package/version.  
- U2: `confirm_token` store (RAM TTL vs other) and TTL.  
- U3: Exact env name for MCP enable flag.  
- U4: Deep Skill store packaging — later sibling REQ or not.  
- U5: Timing of REQ-08 Live ACL residual vs first MCP Live Pass.

## Link matrix

| From | To |
|------|----|
| REQ-13 | Arch [`00-overview.md`](../architecture/13-mcp-family-tools-and-skill/00-overview.md) · this report |
| Arch 00 | REQ-13 · siblings 01–03 · arch-07/08/06/12 pointers |
| This report | REQ-13 · arch 00 |

## Packaging

**Decided** — packaging pack applied: Git ownership ≠ image packaging; MCP composed into same Railway host image as REQ-07/`npm start`.

## Method notes

- Inputs (REQ and/or stories) ≠ target tech arch ≠ new work items.  
- Git ownership ≠ image packaging (packaging pack applied).  
- Recommendation advisory; operator decides — this run: operator ordered auto-accept of recommendations (UX/elegance/consistency).
