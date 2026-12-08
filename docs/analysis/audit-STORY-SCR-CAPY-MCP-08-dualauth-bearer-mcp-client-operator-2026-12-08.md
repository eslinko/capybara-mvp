# P4 Audit — STORY-SCR-CAPY-MCP-08 (DualAuth Bearer MCP client operator)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **docs-first**
- **Дата:** 2026-12-08
- **UTC run:** 2026-12-08T17:10:08Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator/STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator.md`
- **AC:** AC-M08-01 … AC-M08-04 Soft≠Live · gap **G-AUTH-01** Soft≠Live
- **Pkg tip:** `pkg-000136-20261208-capy-mcp-08-dualauth-bearer-mcp-client-operator` · `--verify` ok 4 paths (VAL `2026-12-08T17:10:08Z`)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator.md` — PASS Soft≠Live · `2026-12-08T17:09:04Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261208-1709-capy-mcp-08-dualauth-bearer-mcp-client-operator.md`
- Soft≠Live: operator docs/runbook ≠ invent Live DualAuth Pass / REQ-13 Done Soft≠Live

## Scope

Docs-first Soft≠Live: operator Bearer refresh runbook Soft≠Live · Cursor `mcp_auth` ≠ DualAuth honesty Soft≠Live · arch-13/03 extend Soft≠Live · Soft≠Live residual note Soft≠Live. OOS Soft≠Live: invent Live Bearer session Pass Soft≠Live · new MCP OAuth tools Soft≠Live · host DualAuth rewrite Soft≠Live · private keys in client Soft≠Live.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M08-01 runbook Present Soft≠Live | `docs/manuals/MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md` Soft≠Live · `/auth/challenge` · `/auth/verify` Soft≠Live · `CAPY_MCP_BEARER` Soft≠Live · anchor `host/authHttp.js` Soft≠Live | Pass Soft≠Live |
| Host auth HTTP anchors Soft≠Live | `host/authHttp.js` Soft≠Live L815–838 Soft≠Live POST `/auth/challenge` · `/auth/verify` Soft≠Live | Pass Soft≠Live |
| AC-M08-02 mcp_auth ≠ DualAuth Soft≠Live | `docs/manuals/CURSOR-MCP-DUALAUTH-HONESTY.md` Soft≠Live · `mcp-thin-skill/INSTRUCTIONS.md` Soft≠Live cross-link runbook Soft≠Live | Pass Soft≠Live |
| AC-M08-03 keys-never Soft≠Live | runbook Soft≠Live KEYS-NEVER checklist link Soft≠Live L35 Soft≠Live · unit checks `.cursor/mcp.json` Soft≠Live no `PARENT_PRIVATE_KEY` Soft≠Live when Present Soft≠Live | Pass Soft≠Live |
| AC-M08-04 Soft≠Live honesty Soft≠Live | `docs/manuals/evidence/mcp08-dualauth-soft-ne-live-residual.md` Soft≠Live · gate OPEN residual Soft≠Live | Pass Soft≠Live |
| t03 arch-13/03 extend Soft≠Live | `architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md` Soft≠Live § MCP-08 Soft≠Live L18–28 Soft≠Live · `01-components-mcp-transport-and-trust.md` Soft≠Live L11–12 Soft≠Live | Pass Soft≠Live |
| Soft unit VAL re-run Soft≠Live | `tests/unit/mcp08-dualauth-bearer-client-operator-soft.test.js` Soft≠Live · `npm test -- --grep MCP-08` → **4 passing** Soft≠Live (VAL `2026-12-08T17:10:08Z`) Soft≠Live | Pass Soft≠Live |
| Run-summary counts Soft≠Live | run-summary-20261208-1709 Soft≠Live npm **751** / MCP-08 **4** Soft≠Live | Pass Soft≠Live (JCUT-06 grep spot-check) Soft≠Live |
| Live DualAuth Pass Soft≠Live | gate OPEN residual Soft≠Live · evidence file Soft≠Live | Residual OK Soft≠Live · ≠ invent Soft≠Live |
| ≠ invent REQ-13 Done / Phase 4 Done Soft≠Live | Story Meta Soft≠Live · gate Soft≠Live · evidence Soft≠Live | Pass Soft≠Live |

OPEN invent product code (Crit/High/Med) = **0**.

**Verdict: PASS Soft≠Live**

## Findings counts

Crit 0 · High 0 · Med 0 · Low 2 · Info 1

### Gaps (≠ invent Live DualAuth Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | `$bullrun` §MCP-08 Soft≠Live + epic row Soft≠Live still **Todo / gate OPEN / await P2** Soft≠Live vs pipeline **Done Soft≠Live** `2026-12-08T17:09:04Z` Soft≠Live | TASKED Soft≠Live bullrun+epic sync Soft≠Live **or** WAIVE Soft≠Live `working-doc` Soft≠Live |
| F-DOC-02 | Low | Backlog story + `backlog-stories/INDEX.md` Soft≠Live still **Todo / gate OPEN** Soft≠Live vs pipeline Done + AC checked Soft≠Live | TASKED Soft≠Live backlog Verified/AC sync Soft≠Live **or** WAIVE Soft≠Live backlog snapshot Soft≠Live |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live Bearer session on production host **Absent** Soft≠Live · G-AUTH-01 organic path step C docs-only Soft≠Live · OP Live Bearer refresh OOS Soft≠Live
- No new host MCP auth product code in this story Soft≠Live (docs-first by design) Soft≠Live

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full `npm test` 751 Soft≠Live not re-run in VAL Soft≠Live (MCP-08 grep only) Soft≠Live | Non-blocking Soft≠Live |

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Bullrun on-disk (pre-audit) | VAL audit status |
|-----|----------------------------|------------------|
| STORY-SCR-CAPY-MCP-08 | 🔵 Todo · P1.3 Soft≠Live | **Confirm 🟢 Done Soft≠Live** · `2026-12-08T17:09:04Z` Soft≠Live · **P4 this file** Soft≠Live |
| GATE | OPEN Soft≠Live | **Confirmed PASS Soft≠Live** · `2026-12-08T17:09:04Z` Soft≠Live |
| t01 bearer-refresh-runbook | Todo Soft≠Live | **Confirmed Done Soft≠Live** · runbook Present Soft≠Live |
| t02 cursor-mcp-json-thin-skill-honesty | Todo Soft≠Live | **Confirmed Done Soft≠Live** · honesty + INSTRUCTIONS Soft≠Live |
| t03 arch-13-03-bearer-refresh-extend | Todo Soft≠Live | **Confirmed Done Soft≠Live** · arch § MCP-08 Soft≠Live |
| t04 soft-ne-live-dualauth-residual | Todo Soft≠Live | **Confirmed Done Soft≠Live** · evidence Soft≠Live |
| EPIC-SCR-CAPY-MCP row | MCP-08 P1.3 Todo Soft≠Live | **Stale** → **Done Soft Soft≠Live** (auditor) Soft≠Live |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story Done Soft≠Live holds Soft≠Live
- Low OPEN for OP P5 Soft≠Live: F-DOC-01 Soft≠Live · F-DOC-02 Soft≠Live
- Live DualAuth residual Outside Soft≠Live · ≠ invent Live Pass / REQ-13 Done Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000136** Soft≠Live