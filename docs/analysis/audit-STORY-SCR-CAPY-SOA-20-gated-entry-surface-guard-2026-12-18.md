# P4 Audit — STORY-SCR-CAPY-SOA-20 (`gated-entry-surface-guard`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-18
- **UTC run:** 2026-12-18T10:41:14Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-21 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard.md`
- **AC:** REQ-21 AC-H06 · AC-H08 · AC-H09 · arch DP-7/9 H6
- **Pkg tip:** `pkg-000188-20261218-capy-soa-20-gated-entry-surface-guard` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard.md` — **PASS** · `2026-12-18T10:41:14Z`
- Soft≠Live: Live Pass / REQ-21 Accept / story lifecycle DONE ≠ invent

## Scope

Document gated surfaces (MCP facade + CLI thin Action / FromEnv); Soft guard против ungated `run*FromCommand` callers; DualAuth остаётся на facade (AC-H08).

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-20"
# 8 passing @ 2026-12-18T10:41:14Z

cd capybara && npm test -- --grep "SOA-19"  # 13 passing (regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H06 surface matrix | `gated-surface-matrix-soft.md` · `soaGatedEntrySurfaces.js` L20–51 allowlist · thin Actions grep `run*FromCommand` test L92–98 | Pass Soft≠Live |
| AC-H06 MCP no bypass | `host/mcp/*.js` grep **Absent** `run*FromCommand` · test L79–89 | Pass Soft≠Live |
| AC-H06 ungated guard | walk `packages/core/src` · offenders **[]** · test L101–117 | Pass Soft≠Live |
| AC-H06 facade bridges | `payoutDailyService.js` · `poolChargeService.js` · `activityValidatePayoutService.js` · `sweepSoaService.js` → U1 · test L120–129 | Pass Soft≠Live |
| AC-H08 DualAuth facade-only | money orch grep **Absent** `DualAuth`/`RoleGate`/`mcpToolGate` · test L132–136 | Pass Soft≠Live |
| AC-H09 honesty locks | test L148–151 | Pass Soft≠Live |
| Dep SOA-19 | dual-plane retained · **13** grep SOA-19 pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-18T10:41:14Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**8** cases in `soa20-gated-entry-surface-guard-soft.test.js`).

**REQ-21 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-ARCH-01 | Low | Story/arch cite «lint/test» guard; на диске только mocha walk `packages/core/src` — **Absent** ESLint rule for ungated callers | Add eslint guard in P5 or waive test-only enforce |
| F-DOC-01 | Low | `gated-surface-matrix-soft.md` не перечисляет MCP `executeMoneyToolsFromEnv.js` / `executeSweepFromEnv.js` (идут через `*Op` → facade, не прямой `run*FromCommand`) | Extend matrix doc or P5 waive |
| F-COV-01 | Low | Guard scope `packages/core/src` only — unit tests (e.g. `soa17-…-soft.test.js` L109) вызывают `runDebtLedgerOpFromCommand` напрямую (test bypass, не product entry) | Document test exemption or extend guard scope in P5 |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | MCP facade test checks file length only for `mcpToolGate.js` (L81–83) | Optional deepen or waive |
| F-INFO-02 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 soft surface matrix | CLOSED | **confirmed** matrix + allowlist module |
| t02 ungated guard | CLOSED | **confirmed** offenders **[]** · **F-ARCH-01** partial (no lint) |
| t03 DualAuth facade-only | CLOSED | **confirmed** orch grep |
| t04 soft verify | CLOSED | **confirmed** **8** grep |
| t05 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun (STORY-SCR-CAPY-SOA-20)

| Key | Type | Path | Status | Input package | Notes |
|-----|------|------|--------|---------------|-------|
| STORY-SCR-CAPY-SOA-20 | story | […/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/) | 🟢 P4 PASS Soft≠Live | pkg-000188 active | [audit](./audit-STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard-2026-12-18.md) · **8** grep · await **P5/P8** · ≠ DONE |
| GATE | gate | […/story-acceptance-gate-STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard.md](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/story-acceptance-gate-STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard.md) | 🟢 PASS Soft≠Live | pkg-000188 | P4 `2026-12-18T10:41:14Z` |
| t01 | task | […/task-scr-capybara-t01-soft-surface-matrix-mcp-cli/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/task-scr-capybara-t01-soft-surface-matrix-mcp-cli/) | 🟢 P4 confirmed Soft≠Live | pkg-000188 | DP-7 matrix |
| t02 | task | […/task-scr-capybara-t02-ungated-run-from-command-guard/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/task-scr-capybara-t02-ungated-run-from-command-guard/) | 🟢 P4 confirmed Soft≠Live | pkg-000188 | allowlist walk |
| t03 | task | […/task-scr-capybara-t03-dualauth-facade-only-h6/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/task-scr-capybara-t03-dualauth-facade-only-h6/) | 🟢 P4 confirmed Soft≠Live | pkg-000188 | AC-H08 |
| t04 | task | […/task-scr-capybara-t04-soft-verify-ac-h06-h09/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/task-scr-capybara-t04-soft-verify-ac-h06-h09/) | 🟢 P4 confirmed Soft≠Live | pkg-000188 | **8** soft |
| t05 | task | […/task-scr-capybara-t05-story-acceptance-verification/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-20-gated-entry-surface-guard/task-scr-capybara-t05-story-acceptance-verification/) | 🟢 P4 confirmed Soft≠Live | pkg-000188 | gate PASS |

Обновлено на диске: `capybara/docs/tasks/bullrun-launch-index.md` — шапка HYGN · chronology P4 · таблица §SOA-20