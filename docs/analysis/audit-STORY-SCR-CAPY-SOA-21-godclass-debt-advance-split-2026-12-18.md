# P4 Audit — STORY-SCR-CAPY-SOA-21 (`godclass-debt-advance-split`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-18
- **UTC run:** 2026-12-18T10:50:22Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-21 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split.md`
- **AC:** REQ-21 AC-H05 · AC-H08 · AC-H09 · arch DP-8/9/10 H5
- **Pkg tip:** `pkg-000190-20261218-capy-soa-21-godclass-debt-advance-split` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split.md` — **PASS** · `2026-12-18T10:50:22Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261218-1047-capy-soa-21-godclass-debt-advance-split.md`
- Soft≠Live: Live Pass / REQ-21 Accept / story lifecycle DONE ≠ invent

## Scope

Split debt/advance god-class internals под сохранённым публичным API (`*Orchestrator` · `run*FromCommand`); U-mod файлы; cross-cut Soft verify AC-H05/H08/H09.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-21"
# 6 passing @ 2026-12-18T10:50:22Z

cd capybara && npm test -- --grep "SOA-10"   # 9 passing
cd capybara && npm test -- --grep "SOA-17"   # 6 passing
cd capybara && npm test -- --grep "SOA-20"   # 10 passing
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H05 public API stable | `soa21-…-soft.test.js` L77–87 keys match inventory · `public-api-inventory-soft.md` | Pass Soft≠Live |
| AC-H05 U-mod Present | `debtLedgerOrchestratorSupport.js` · `MutateDispatch.js` · `FromCommand.js` + advance trio · test L89–95 | Pass Soft≠Live |
| AC-H05 command legs extracted | `runDebtLedger*FromCommand` in `debtLedgerOrchestratorFromCommand.js` L31–68 · barrel re-export L36–39 | Pass Soft≠Live |
| AC-H08 no Action in orch | grep **Absent** `new *Action(` / `actions/` in money orch set · test L97–109 | Pass Soft≠Live |
| AC-H08 DualAuth not in orch | retained via SOA-20 suite **10** pass | Pass Soft≠Live |
| AC-H09 honesty locks | test L112–115 | Pass Soft≠Live |
| Entry allowlist SOA-21 legs | `soaGatedEntrySurfaces.js` L56–57 `*OrchestratorFromCommand.js` allowlisted | Pass Soft≠Live |
| Dep SOA-20 | SOA-20 **10** grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-18T10:50:22Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**6** cases in `soa21-godclass-debt-advance-split-soft.test.js`).

**REQ-21 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-ARCH-01 | Low | Основной класс `DebtLedgerOrchestrator` / `AdvanceLedgerOrchestrator` остаётся в barrel (**1373** / **1000** LOC); U-mod вынесли support · dispatch · `FromCommand` (~**72+39+89** / **51+25+83** LOC) — не полный slice тела ops | Further modularize in follow-up or P5 waive partial H5 |
| F-COV-01 | Low | t04 «cross-cut» DP-10: suite не проверяет journal SoT / gated-entry guard явно (полагается на SOA-18/20 suites) | Extend `soa21` soft or P5 waive |
| F-DOC-01 | Low | Backlog/story meta всё ещё цитирует pre-split LOC ~1482/1071 без post-P3 snapshot в inventory | Update inventory / SSOT |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 public API inventory | CLOSED | **confirmed** `public-api-inventory-soft.md` + export keys |
| t02 split debt | CLOSED | **confirmed** U-mod ×3 wired · **F-ARCH-01** partial body |
| t03 split advance | CLOSED | **confirmed** U-mod ×3 wired · **F-ARCH-01** partial |
| t04 cross-cut soft | CLOSED | **confirmed** **6** grep · **F-COV-01** partial DP-10 |
| t05 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun (STORY-SCR-CAPY-SOA-21)

| Key | Type | Path | Status | Input package | Notes |
|-----|------|------|--------|---------------|-------|
| STORY-SCR-CAPY-SOA-21 | story | […/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/) | 🟢 P4 PASS Soft≠Live | pkg-000190 active | [audit](./audit-STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split-2026-12-18.md) · **6** grep · await **P5/P8** · ≠ DONE |
| GATE | gate | […/story-acceptance-gate-STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split.md](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/story-acceptance-gate-STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split.md) | 🟢 PASS Soft≠Live | pkg-000190 | P4 `2026-12-18T10:50:22Z` |
| t01 | task | […/task-scr-capybara-t01-inventory-public-api-debt-advance/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/task-scr-capybara-t01-inventory-public-api-debt-advance/) | 🟢 P4 confirmed Soft≠Live | pkg-000190 | inventory |
| t02 | task | […/task-scr-capybara-t02-split-debt-orchestrator-internals/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/task-scr-capybara-t02-split-debt-orchestrator-internals/) | 🟢 P4 confirmed Soft≠Live | pkg-000190 | U-mod ×3 · F-ARCH partial |
| t03 | task | […/task-scr-capybara-t03-split-advance-orchestrator-internals/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/task-scr-capybara-t03-split-advance-orchestrator-internals/) | 🟢 P4 confirmed Soft≠Live | pkg-000190 | U-mod ×3 |
| t04 | task | […/task-scr-capybara-t04-soft-verify-godclass-hygiene/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/task-scr-capybara-t04-soft-verify-godclass-hygiene/) | 🟢 P4 confirmed Soft≠Live | pkg-000190 | **6** soft |
| t05 | task | […/task-scr-capybara-t05-story-acceptance-verification/](epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-21-godclass-debt-advance-split/task-scr-capybara-t05-story-acceptance-verification/) | 🟢 P4 confirmed Soft≠Live | pkg-000190 | gate PASS |

Обновлено на диске: `capybara/docs/tasks/bullrun-launch-index.md` — шапка HYGN · chronology P4 · таблица §SOA-21