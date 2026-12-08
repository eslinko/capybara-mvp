# P4 Audit — STORY-SCR-CAPY-MHARD-05 (Live debt/advance limits residual honesty)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **docs-first**
- **Дата:** 2026-12-08
- **UTC run:** 2026-12-08T17:35:37Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty/STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty.md`
- **AC:** AC-H05-01 … AC-H05-04 Soft≠Live · gap **G-OPS-01** (docs Close)
- **Pkg tip:** `pkg-000140-20261208-capy-mhard-05-live-debt-advance-limits-residual-honesty`
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty.md` — PASS Soft≠Live · `2026-12-08T17:34:42Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261208-1734-capy-mhard-05-live-debt-advance-limits-residual-honesty.md`
- Soft≠Live: limits residual docs ≠ invent Live limits Pass / REQ-15 Done

## Scope

Docs-first Soft≠Live: `MCP-RAILWAY-HOST.md` limits Absent residual · G-AUTH/Bearer order · arch-15/03+02 extend · G-OPS-01 Close · REQ-15 footnote · bootstrap §F · Soft≠Live evidence. OOS Soft≠Live: invent Live limits Pass · host money-preflight rewrite (MHARD-03) · limits JSON mount product wave · REQ-15 Accepted invent.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H05-01 limits residual | `docs/manuals/MCP-RAILWAY-HOST.md` § Live limits · arch-15/03 L44–51 · arch-15/02 L46–54 | Pass Soft≠Live |
| AC-H05-02 Bearer first | manual order table L10–18 · gaps G-OPS-01 Order · bootstrap §F | Pass Soft≠Live |
| AC-H05-03 ≠ invent Live Pass | manual · `mhard05-limits-soft-ne-live-residual.md` · arch honesty rows | Pass Soft≠Live |
| AC-H05-04 ≠ REQ-15 alone | `requirements/15-mcp-live-hardening.md` footnote L143–151 · residual | Pass Soft≠Live |
| Code anchor limitsPath | `host/mcp/actionInvoker.js` optional `limitsPath` L207–223 · L303–319 (unit t01) | Pass Soft≠Live |
| G-OPS-01 Close (docs) | `gaps-mcp-operator-family-report-2026-12-04.md` § G-OPS-01 Close row | Pass Soft≠Live |
| MHARD-03 distinct | manual L28 · arch-15/02 EMCP_CONFIG_MONEY vs EDEBT_LIMITS | Pass Soft≠Live |
| Soft unit VAL re-run | `mhard05-live-debt-advance-limits-residual-honesty-soft.test.js` · `npm test -- --grep MHARD-05` → **4 passing** (VAL `2026-12-08T17:35:37Z`) | Pass Soft≠Live |
| Run-summary counts | run-summary-1734 · npm **769** / MHARD-05 **4** (grep re-run; full 769 not re-run) | Pass Soft≠Live (partial) |
| Live limits Pass | gate OPEN residual · evidence | Residual OK · ≠ invent |
| ≠ invent REQ-15 Done | gate · REQ footnote | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate): yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **2** · Info **1**

### Gaps (≠ invent Live limits Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog source `STORY-SCR-CAPY-MHARD-05-….md` Handoff still **Await OP P1.3 / P3** vs pipeline **Done** `2026-12-08T17:34:42Z` (AC checked — OK) | TASKED backlog Handoff sync **or** WAIVE `backlog snapshot` |
| F-DOC-02 | Low | Pipeline `epics/EPIC-SCR-CAPY-MHARD/EPIC-SCR-CAPY-MHARD.md` header L8 **MHARD-05 P1.3 applied** stale vs story row L25 P3 Done + gate PASS | TASKED epic header sync **or** WAIVE working-doc |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live enforced limits on mutating journal ops **Absent** as Pass from docs alone
- Limits JSON volume/mount — product follow-up (name ≠ create)

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full `npm test` 769 not re-run in VAL (MHARD-05 grep only) | Non-blocking |

## Regressions

- **None observed** vs MHARD-03 money preflight baseline: `EMCP_CONFIG_MONEY` path unchanged · `limitsPath` wiring Present in `actionInvoker.js` · docs-first wave did not require host edits for AC.

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-MHARD-05 | Done P3 · await P4 | **Confirmed** Done `2026-12-08T17:34:42Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** PASS · MHARD-05 **4** (VAL grep) |
| t01 mcp-railway-host-limits-residual | Done P3 | **Confirmed** · `MCP-RAILWAY-HOST.md` |
| t02 order-g-auth-first-g-ops-01 | Done P3 | **Confirmed** · order + gaps |
| t03 arch-15-03-02-limits-footnote | Done P3 | **Confirmed** · arch-15/03 · 02 |
| t04 g-ops-01-non-goal-soft-ne-live | Done P3 | **Confirmed** · residual · G-OPS-01 Close |
| Актуальная точка header | await P4 MHARD-05 | **Updated** post-audit · next **P5** |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-DOC-02
- Live limits residual **Outside** Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000140** immutable Soft≠Live