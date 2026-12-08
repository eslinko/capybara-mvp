# P4 Audit — STORY-SCR-CAPY-MCP-11 (payout.daily Phase-A preview fence)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **docs-first**
- **Дата:** 2026-12-08
- **UTC run:** 2026-12-08T17:28:19Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence/STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence.md`
- **AC:** AC-M11-01 … AC-M11-05 Soft≠Live · gap **G-PAY-01**
- **Pkg tip:** `pkg-000139-20261208-capy-mcp-11-payout-daily-phase-a-preview-fence`
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence.md` — PASS Soft≠Live · `2026-12-08T17:27:34Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261208-1727-capy-mcp-11-payout-daily-phase-a-preview-fence.md`
- Soft≠Live: Phase-A preview fence ≠ invent `payout.summary` / Live mutate Pass

## Scope

Docs-first Soft≠Live: Phase-A `payout.daily` without `confirm_token` operator fence · ambiguity (a)/(b)/(c) · arch-13/02 + arch-15/01 extend · G-PAY-01 Close · JCUT-06 activity-path honesty · bootstrap §E. OOS Soft≠Live: invent `payout.summary` · host confirm rewrite · Live mutate / historical journal Pass as catalog tool · REQ-13/15 Done invent.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M11-01 Phase-A fence | `MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md` · Omit `confirm_token` · fence § | Pass Soft≠Live |
| Host Phase-A wire Present | `actionInvoker.js` L109–128 action 2 needs token · L405–434 `needs_confirm` + `buildPhaseAPreview` when no `confirmToken` | Pass Soft≠Live |
| `payout.daily` catalog | `toolRegistry.js` `payout.daily` action 2 · no `payout.summary` (unit) | Pass Soft≠Live |
| AC-M11-02 ambiguity (a)/(b)/(c) | runbook OP table · gaps G-PAY-01 Close L72 | Pass Soft≠Live |
| AC-M11-03 no `payout.summary` | runbook § Explicit non-goals · catalog unit | Pass Soft≠Live |
| AC-M11-04 Soft≠Live honesty | `evidence/mcp11-payout-preview-soft-ne-live-residual.md` | Pass Soft≠Live |
| AC-M11-05 JCUT-06 / activity path | runbook § Activity · `ndjsonLogReader.js` `listActivityPayloads` · `type === 'day'` (unit t04) | Pass Soft≠Live |
| t03 arch extend | arch-13/02 L28 · arch-15/01 L24–26 | Pass Soft≠Live |
| Bearer prerequisite | runbook Prerequisites · `INSTRUCTIONS.md` payout § · bootstrap §E | Pass Soft≠Live |
| Soft unit VAL re-run | `mcp11-payout-daily-phase-a-preview-fence-soft.test.js` · `npm test -- --grep MCP-11` → **6 passing** (VAL `2026-12-08T17:28:19Z`) | Pass Soft≠Live |
| Run-summary counts | run-summary-1727 · npm **765** / MCP-11 **6** (grep re-run; full 765 not re-run) | Pass Soft≠Live (partial) |
| Live mutate Pass | gate OPEN residual · evidence | Residual OK · ≠ invent |
| ≠ invent REQ-13/15 Done | story/gate/evidence | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate): yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (≠ invent Live mutate Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog **source** `STORY-SCR-CAPY-MCP-11-….md` — Meta Done vs **AC unchecked** · Validation Gate unchecked vs pipeline/gate PASS `2026-12-08T17:27:34Z` | TASKED backlog source sync **or** WAIVE `backlog snapshot` |
| F-DOC-02 | Low | `backlog-stories/INDEX.md` L402 + package `INDEX.md` L22 still **Todo / gate OPEN** vs pipeline Done + gate PASS | TASKED backlog INDEX sync **or** WAIVE |
| F-DOC-03 | Low | Backlog `capybara-mcp-family-tools-and-skill/EPIC-SCR-CAPY-MCP.md` L33 **MCP-11 Todo** vs pipeline/epic Done | TASKED backlog epic sync **or** WAIVE |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Phase-B payout mutate on production **not** auto-claimed from Phase-A preview
- Historical payout journal MCP read **Absent** in catalog (`payout.summary` by design OOS)

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full `npm test` 765 not re-run in VAL (MCP-11 grep only) | Non-blocking |
| F-INFO-02 | Info | `MCP-TOOLS-REFERENCE.md` absent (gap report §6); dedicated runbook + INSTRUCTIONS deliver AC | Cross-story · out-of-DoD |

## Regressions

- **None observed** vs MCP-05/MHARD-01 confirm baseline: action 2 still requires token for Phase B · Phase-A preview path unchanged and documented · no `payout.summary` added.

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-MCP-11 | Done P3 · await P4 | **Confirmed** Done `2026-12-08T17:27:34Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** PASS · MCP-11 **6** (VAL grep) |
| t01 payout-daily-phase-a-preview-fence | Done P3 | **Confirmed** · runbook + Phase-A wire |
| t02 ambiguity-abc-g-pay-01 | Done P3 | **Confirmed** · (a)/(b)/(c) + gaps link |
| t03 arch-13-02-15-01-preview-extend | Done P3 | **Confirmed** · arch-13/02 + 15/01 |
| t04 g-pay-01-non-goal-soft-ne-live | Done P3 | **Confirmed** · residual + G-PAY-01 Close |
| Актуальная точка header | await P4 MCP-11 | **Updated** post-audit · next **P5** |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-DOC-02 · F-DOC-03
- Live mutate / historical journal residual **Outside** Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000139** immutable Soft≠Live