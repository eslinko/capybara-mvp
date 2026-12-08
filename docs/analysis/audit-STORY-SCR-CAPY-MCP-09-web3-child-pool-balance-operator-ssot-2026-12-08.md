# P4 Audit — STORY-SCR-CAPY-MCP-09 (Web3 child + pool balance operator SSOT)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **docs-first**
- **Дата:** 2026-12-08
- **UTC run:** 2026-12-08T17:16:43Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot/STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot.md`
- **AC:** AC-M09-01 … AC-M09-04 Soft≠Live · gap **G-BAL-01** docs close path
- **Pkg tip:** `pkg-000137-20261208-capy-mcp-09-web3-child-pool-balance-operator-ssot`
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot.md` — PASS Soft≠Live · `2026-12-08T17:15:55Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261208-1715-capy-mcp-09-web3-child-pool-balance-operator-ssot.md`
- Soft≠Live: operator web3 SSOT ≠ invent Live balance Pass / MCP balance tools

## Scope

Docs-first Soft≠Live: web3 `balanceOf` operator SSOT runbook · arch-13/02+03 extend · G-BAL-01 close link · bootstrap + thin-skill honesty · Soft≠Live residual. OOS Soft≠Live: invent MCP `balance` / `pool.balance` · host catalog change · Live on-chain Pass as MCP tool · REQ-13 Phase 4 Done.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M09-01 runbook Present | `docs/manuals/MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md` · `balanceOf` · cast example · env anchors | Pass Soft≠Live |
| AC-M09-02 no MCP balance tool | `host/mcp/toolRegistry.js` `FAMILY_MCP_TOOLS` — no `balance` / `pool.balance` (unit + manual) · `pool.charge` action 3 mutate | Pass Soft≠Live |
| AC-M09-03 family.check / scanner | runbook table L9–14 · `family.check` description L83–84 health/mode/wallets · INSTRUCTIONS § MCP-09 | Pass Soft≠Live |
| AC-M09-04 Soft≠Live stale dialog | `docs/manuals/evidence/mcp09-balance-soft-ne-live-residual.md` · runbook AC-M09-04 § | Pass Soft≠Live |
| t03 arch extend | `architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md` L24 · `03-skill-bearer-packaging-verify-residual.md` L30–39 | Pass Soft≠Live |
| G-BAL-01 close path | `docs/analysis/gaps-mcp-operator-family-report-2026-12-04.md` G-BAL-01 **Close** row links runbook + bootstrap | Pass Soft≠Live |
| Intermediary bootstrap step B | `docs/manuals/prompts/mcp-intermediary-bootstrap.md` · WEB3 SSOT link · G-BAL-01 | Pass Soft≠Live |
| Soft unit VAL re-run | `tests/unit/mcp09-web3-child-pool-balance-operator-ssot-soft.test.js` · `npm test -- --grep MCP-09` → **4 passing** (VAL `2026-12-08T17:16:43Z`) | Pass Soft≠Live |
| Run-summary counts | run-summary-1715 · npm **755** / MCP-09 **4** (grep re-run confirms 4; full 755 not re-run) | Pass Soft≠Live (partial) |
| Live balance Pass | gate OPEN residual · evidence file | Residual OK Soft≠Live · ≠ invent |
| ≠ invent REQ-13 Done | story/gate/evidence explicit | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate): yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (≠ invent Live balance Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog `INDEX.md` + `capybara-mcp-family-tools-and-skill/INDEX.md` + source `STORY-SCR-CAPY-MCP-09-….md` still **Todo / gate OPEN / AC unchecked** vs pipeline **Done** `2026-12-08T17:15:55Z` | TASKED backlog+source sync **or** WAIVE `backlog snapshot` |
| F-DOC-02 | Low | `epics/EPIC-SCR-CAPY-MCP/EPIC-SCR-CAPY-MCP.md` header L9 **MCP-09 Todo · gate OPEN · await P2** stale vs story row L27 Done + gate PASS | TASKED epic header sync **or** WAIVE working-doc |
| F-DOC-03 | Low | Pipeline + backlog story **Verified current state** still **bootstrap Absent until OP/P3** · on disk `docs/manuals/prompts/mcp-intermediary-bootstrap.md` **Present** (updated in P3) | TASKED story meta refresh **or** WAIVE frozen snapshot |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live on-chain balance proof via MCP tool **Absent** by design · operator fresh `eth_call` at claim time
- G-BAL-01 **documentation close** — not a missing host balance implementation

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full `npm test` 755 not re-run in VAL (MCP-09 grep only) | Non-blocking |
| F-INFO-02 | Info | `MCP-TOOLS-REFERENCE.md` linked from story/gap report · **Absent** on disk under `docs/manuals/` (pre-existing MCP doc debt; SSOT delivered via dedicated runbook + INSTRUCTIONS) | Track cross-story · not MCP-09 product invent |

## Regressions

- **None observed** vs MCP-03 catalog baseline: no new `balance` / `pool.balance` in `FAMILY_MCP_TOOLS` · docs-first wave did not require host edits for AC.

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-MCP-09 | Done P3 · await P4 | **Confirmed** Done Soft≠Live `2026-12-08T17:15:55Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** PASS `2026-12-08T17:15:55Z` · MCP-09 **4** |
| t01 web3-balanceof-ssot-manual | Done | **Confirmed** · `MCP-WEB3-CHILD-POOL-BALANCE-OPERATOR-SSOT.md` |
| t02 network-wallets-pool-env | Done | **Confirmed** · env table in runbook |
| t03 arch-13-02-03-balance-ssot-extend | Done | **Confirmed** · arch § MCP-09 |
| t04 g-bal-01-non-goal-soft-ne-live | Done | **Confirmed** · evidence + gap Close link |
| Актуальная точка header | await P4 MCP-09 | **Updated** post-audit MCP-09 · next **P5** |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-DOC-02 · F-DOC-03
- Live balance residual **Outside** Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000137** immutable Soft≠Live