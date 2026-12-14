# P4 Audit — STORY-SCR-CAPY-SOA-15 (`format-amount-human-soa`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-14
- **UTC run:** 2026-12-14T12:59:07Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-21 Accept / REQ-20 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-15-format-amount-human-soa/STORY-SCR-CAPY-SOA-15-format-amount-human-soa.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-15-format-amount-human-soa.md`
- **AC:** REQ-21 AC-H07 · AC-H08 · AC-H09 · arch DP-6/9 H7
- **Pkg tip:** `pkg-000177-20261214-capy-soa-15-format-amount-human-soa` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-15-format-amount-human-soa.md` — **PASS** · `2026-12-14T12:59:07Z`
- **U-fmt (P3 lock):** `packages/core/src/soa/lib/formatAmountHuman.js`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261214-1258-capy-soa-15-format-amount-human-soa.md`
- Soft≠Live: Live Pass / REQ-21 Accept / story lifecycle DONE ≠ invent

## Scope

Canon `formatAmountHuman` in soa/lib · retarget money orch + `debtAmount` · thin Action re-export · `soa15-format-amount-human-soa-soft.test.js`. OOS: H4 ctor · H1 shim · Live Pass.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-15"
# 6 passing @ 2026-12-14T12:59:07Z

cd capybara && npm test -- --grep "SOA-13"
# 10 passing (sweep orchestrator regression)

# spot (journal env — not SOA-15 grep blocker):
# npx mocha tests/unit/sweep-to-parent.test.js --config tests/.mocharc.json
# npx mocha tests/unit/debt-human-amount.test.js --config tests/.mocharc.json
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H07: canon in soa/lib (**U-fmt**) | `soa/lib/formatAmountHuman.js` L13–25 · test L28–31 | Pass Soft≠Live |
| AC-H07: money orch ≠ Action require | `payoutDailyOrchestratorService.js` L12 · `poolChargeOrchestratorService.js` L14 · `activityPayoutOrchestratorService.js` L20 · test L33–38 | Pass Soft≠Live |
| AC-H07 spirit: `debtAmount` → soa/lib | `debt/debtAmount.js` L5 · `formatRawAmount` L56 · test L41–45 | Pass Soft≠Live |
| Sweep dedupe local helper | `sweepOrchestratorService.js` L11 · no local `function formatAmountHuman` · test L47–51 | Pass Soft≠Live |
| AC-H08: thin Action re-export | `SweepToParentAction.js` L15 · L65 · test L53–58 | Pass Soft≠Live |
| AC-H08: sweep re-export coexist | `sweepOrchestratorService.js` L344 `formatAmountHuman` re-export | Pass documented · **F-ARCH-01** |
| AC-H08: DualAuth not in orch | grep **Absent** `confirm_token` in `payoutDailyOrchestratorService.js` | Pass Soft≠Live |
| AC-H09: honesty locks | test L60–64 · `soaSoftHonestyLocks.js` | Pass Soft≠Live |
| SOA-13 regression | **10** pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-14T12:59:07Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**6** grep SOA-15).

**REQ-21 Accept / REQ-20 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **2**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Formatter golden tests L29–30 only 2 cases — нет тысячных пробелов / trailing-zero edge из эталона sweep | Extend `soa15-…-soft.test.js` или P5 waive |
| F-COV-02 | Low | `formatRawAmount` behavior не вызван в SOA-15 suite (только grep `debtAmount`) | Add unit assert or P5 waive |
| F-ARCH-01 | Low | `sweepOrchestratorService` + `SweepToParentAction` оба re-export `formatAmountHuman` — три пути наружу (lib + 2 re-export) | P5 doc coexist или waive |
| F-DOC-01 | Low | Backlog unchecked AC · INDEX L514 await P4 | backlog/INDEX reconcile post-P4 |
| F-DOC-02 | Low | Pipeline story unchecked AC · bullrun t01–t06 mix P3/P4 | SSOT sync |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-REG-01 | Info | `sweep-to-parent.test.js` / `debt-human-amount.test.js` VAL fail `journalStore` — не formatter delta; лог sweep всё ещё `10 CAPY` / `100 CAPY` | CI journal fixture / ≠ P4 AC-H07 blocker |
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 extract canon | Done | **confirmed** `soa/lib/formatAmountHuman.js` |
| t02 retarget money orch | Done | **confirmed** three orch imports |
| t03 retarget debtAmount | Done | **confirmed** L5 soa/lib |
| t04 thin re-export | Done | **confirmed** Action L65 |
| t05 soft grep | Done | **confirmed** **6** pass · **F-COV-01** |
| t06 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка HYGN/SOA-15 · chronology P4 · таблица §SOA-15 story/gate/t01–t06.