# P4 Audit — STORY-SCR-CAPY-SOA-19 (`confirm-dual-plane-reality`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-18
- **UTC run:** 2026-12-18T10:33:44Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-21 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality.md`
- **AC:** REQ-21 AC-H02 · AC-H08 · AC-H09 · arch DP-4/9 H2 · consume REQ-15
- **Pkg tip:** `pkg-000186-20261218-capy-soa-19-confirm-dual-plane-reality` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality.md` — **PASS** · `2026-12-18T10:33:44Z`
- Soft≠Live: Live Pass / REQ-21 Accept / story lifecycle DONE ≠ invent

## Scope

Dual-plane confirm (MCP facade vs CLI `confirmFn`→`confirmPayment`); выровнять activity reality confirm с daily/charge; soa orch **не** валидирует MCP `confirm_token`; Soft verify без тихого `gfl_reality` money path.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-19"
# 10 passing @ 2026-12-18T10:33:44Z

cd capybara && npm test -- --grep "SOA-18"  # 11 passing (regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H02 dual-plane contract | `soaDualPlaneConfirm.js` L4–18 markers · `actionInvoker.js` L88+ `confirm_token` two-phase · daily JSDoc L6–8 `host/mcp/actionInvoker.js` | Pass Soft≠Live |
| AC-H02 activity reality confirm | `activityPayoutOrchestratorService.js` L349–357 `confirmCliCollaboratorBeforeMoneyTransfer` + `allowMockSkipInteractiveConfirm: true` · before journal commit (grep order test L65–67) | Pass Soft≠Live |
| AC-H02 daily/charge honesty ref | `payoutDailyOrchestratorService.js` L294–317 `confirmPayment` before `capyToken.transfer` · `poolChargeOrchestratorService.js` L155–168 before `_transferChildToParent` | Pass Soft≠Live |
| AC-H02 no silent gfl_reality skip | `shouldSkipInteractiveCliConfirm` L26–27 mock-only · `confirmCliCollaboratorBeforeMoneyTransfer` L55–65 → `confirmPayment` TTY fail-closed L48–54 · test L77–98 | Pass Soft≠Live |
| AC-H08 MCP token facade-only | grep **Absent** runtime `confirm_token` in `packages/core/src/soa/*.js` orch bodies except JSDoc markers in `soaDualPlaneConfirm.js` L6/17 · test L43–49 | Pass Soft≠Live |
| AC-H08 no DualAuth in soa | grep **Absent** `DualAuth` / `mcpToolGate` imports in money orch set · test L54–58 | Pass Soft≠Live |
| AC-H09 Soft honesty | `soaSoftHonestyLocks` test L121–124 | Pass Soft≠Live |
| t01 DP-4 doc inventory | `task-scr-capybara-t01-…/dual-plane-inventory-soft.md` on disk | Pass Soft≠Live |
| Dep SOA-18 | journal durable path unchanged · SOA-18 **11** grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-18T10:33:44Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**10** cases in `soa19-confirm-dual-plane-reality-soft.test.js`).

**REQ-21 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Activity payout confirm verified by static source order + helper unit tests — нет behavioral smoke оркестратора (cancel / TTY path) | Extend soft suite in P5 or waive |
| F-DOC-01 | Low | `task-scr-capybara-t02-…/README.md` L20 всё ещё описывает `confirmPayment` only when `!isMockMode`; код L344–357 вызывает helper при любом `wantsPayout` | Reconcile task README / SSOT (P5 t-SSOT or waive) |
| F-ARCH-01 | Low | `sweepOrchestratorService.js` L148 `capyToken.transfer` **без** `confirmPayment` (pre-existing; вне story touchpoints t01–t04) | Track follow-up story or P5 waive |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Soft test asserts `mcpToolGate.js` length > 0 only — не читает RoleGate policy | Optional deepen or waive |
| F-INFO-02 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 document dual-plane | CLOSED | **confirmed** `dual-plane-inventory-soft.md` + `soaDualPlaneConfirm.js` + daily JSDoc |
| t02 align activity reality | CLOSED | **confirmed** helper wired · **F-DOC-01** task README drift |
| t03 orch no MCP token | CLOSED | **confirmed** grep guard + facade boundary |
| t04 soft no silent gfl_reality | CLOSED | **confirmed** **10** grep |
| t05 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun (STORY-SCR-CAPY-SOA-19)

| Key | Type | Path | Status | Input package | Notes |
|-----|------|------|--------|---------------|-------|
| STORY-SCR-CAPY-SOA-19 | story | […/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/) | 🟢 P4 PASS Soft≠Live | pkg-000186 active | [audit](./audit-STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality-2026-12-18.md) · **10** grep · await **P5/P8** · ≠ DONE |
| GATE | gate | […/story-acceptance-gate-STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality.md](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/story-acceptance-gate-STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality.md) | 🟢 PASS Soft≠Live | pkg-000186 | P4 `2026-12-18T10:33:44Z` |
| t01 | task | […/task-scr-capybara-t01-document-dual-plane-mcp-cli/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/task-scr-capybara-t01-document-dual-plane-mcp-cli/) | 🟢 P4 confirmed Soft≠Live | pkg-000186 | DP-4 inventory |
| t02 | task | […/task-scr-capybara-t02-align-activity-reality-confirm/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/task-scr-capybara-t02-align-activity-reality-confirm/) | 🟢 P4 confirmed Soft≠Live | pkg-000186 | helper · **F-DOC-01** README |
| t03 | task | […/task-scr-capybara-t03-orch-no-mcp-confirm-token/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/task-scr-capybara-t03-orch-no-mcp-confirm-token/) | 🟢 P4 confirmed Soft≠Live | pkg-000186 | AC-H08 grep |
| t04 | task | […/task-scr-capybara-t04-soft-no-silent-gfl-reality/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/task-scr-capybara-t04-soft-no-silent-gfl-reality/) | 🟢 P4 confirmed Soft≠Live | pkg-000186 | **10** soft |
| t05 | task | […/task-scr-capybara-t05-story-acceptance-verification/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality/task-scr-capybara-t05-story-acceptance-verification/) | 🟢 P4 confirmed Soft≠Live | pkg-000186 | gate PASS |

Обновлено на диске: `capybara/docs/tasks/bullrun-launch-index.md` — шапка HYGN · chronology P4 · таблица §SOA-19 · gate story pipeline sync