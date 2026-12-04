# STORY-SCR-CAPY-MCP-06 — Thin Skill + Bearer; keys never

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft (P3 `2026-11-27T22:23:42Z` · pkg-000111 · gate PASS · **P4 PASS** VAL 2026-11-27 · OPEN=0) · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md) §7 · AC-M07 M08
- **Architecture:** [`../../../../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../../../../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md)
- **Proposal:** [`../../../../../analysis/proposal-mcp-stories-2026-11-27.md`](../../../../../analysis/proposal-mcp-stories-2026-11-27.md) C13–C14
- **Depends:** MCP-02 Soft Present
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md`
- **Package:** `pkg-000111-20261127-capy-mcp-06-thin-skill-bearer-no-keys`
- **Scaffolded:** `2026-11-27T22:20:51Z`
- **P3 Done:** `2026-11-27T22:23:42Z`
- **Lock:** Soft≠Live · pack `docs/manuals/mcp-thin-skill/` · `/mcp` · Bearer secret only · AC-M07/M08 · ≠ invent deep Skill store · ≠ invent Phase 4 Done

## Scope
- Thin ChatGPT Skill / MCP client pack: server URL (`/mcp`), operator UX prompts (may reuse USER-MANUAL P1/P2 patterns).
- Operator obtains **Bearer** via existing `/auth` (REQ-08/10) out-of-band; places Bearer in Skill secret / MCP auth header.
- Privilege **none** in Skill — all authority server-side (AC-M08 class).
- **Never** embed `PARENT_*` / child / deployer private keys in Skill prompts or client payloads (AC-M07).

## Out of scope
- Deep Skill store packaging (optional later sibling REQ)
- Custody of keys inside ChatGPT
- Invent long-lived OAuth beyond Bearer
- Live Pass / Phase 4 Done invent

## Verified current state (Code Facts)
- Soft Present: `docs/manuals/mcp-thin-skill/` · Soft unit mcp06
- Auth Bearer Soft Present — `host/authHttp.js`
- Money keys: server `.env` only (REQ-07)
- MCP path lock: `/mcp` Soft Present (MCP-01) · DualAuth Soft Present (MCP-02)

## Acceptance Criteria
- [x] Thin Skill/MCP client config Present Soft (points at `/mcp`; Bearer secret slot)
- [x] Pack/review assert: no private keys required in client payloads (AC-M07)
- [x] Docs state chat cannot bypass RoleGate (AC-M08)
- [x] Deep packaging deferred honesty (not blocking Phase 4 start)

## Точки в коде
- Soft Present: `capybara/docs/manuals/mcp-thin-skill/`
- Soft unit: `capybara/tests/unit/mcp06-thin-skill-bearer-no-keys.test.js`
- Auth login out-of-band: `/auth/*` Soft Present
- Arch: `03-skill-bearer-packaging-verify-residual.md`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-thin-pack-structure | 🟢 Done Soft · P4 **Pass** |
| t02 | task-scr-capybara-t02-bearer-ux-mcp-url | 🟢 Done Soft · P4 **Pass** |
| t03 | task-scr-capybara-t03-keys-never-checklist | 🟢 Done Soft · P4 **Pass** |
| t04 | task-scr-capybara-t04-deep-skill-deferred-note | 🟢 Done Soft · P4 **Pass** |

## Validation Gate
- [x] t01–t04 Done · Soft AC PASS
- Soft≠Live · ≠ invent Phase 4 Done / deep Skill store
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md`](./story-acceptance-gate-STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md) **PASS** `2026-11-27T22:23:42Z`

## Handoff
P3 Execute Done `2026-11-27T22:23:42Z` · tip pkg-000111 · gate PASS · **P4 PASS** · OPEN=0 · npm 644 · Soft≠Live. VAL does not advance phases.
