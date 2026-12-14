# P4 Audit — STORY-SCR-CAPY-SOA-16 (`activity-advance-orchestrator-api`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-14
- **UTC run:** 2026-12-14T13:09:21Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-21 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-16-activity-advance-orchestrator-api/STORY-SCR-CAPY-SOA-16-activity-advance-orchestrator-api.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-16-activity-advance-orchestrator-api.md`
- **AC:** REQ-21 AC-H04 · AC-H08 · AC-H09 · arch DP-5/9 H4 · **U-emb**
- **Pkg tip:** `pkg-000179-20261214-capy-soa-16-activity-advance-orchestrator-api` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-16-activity-advance-orchestrator-api.md` — **PASS** · `2026-12-14T13:09:21Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261214-1309-capy-soa-16-activity-advance-orchestrator-api.md`
- Soft≠Live: Live Pass / REQ-21 Accept / story lifecycle DONE ≠ invent

## Scope

Retire `new AdvanceLedgerAction` in soa · **U-emb** `preflightEmbedded` / `settleEmbedded` on `AdvanceLedgerOrchestrator` · `createAdvanceOrchestratorForActivityEmbedded` · activity callers L327–441 · thin Action outside soa.

## Commands (VAL)

```bash
cd capybara && npx mocha tests/unit/soa16-activity-advance-orchestrator-api-soft.test.js --config tests/.mocharc.json
# 5 passing @ 2026-12-14T13:09:21Z

cd capybara && npm test -- --grep "SOA-16"
# 6 passing (includes SOA-14 case title «SOA-16 H4» — see F-COV-02)

cd capybara && npm test -- --grep "SOA-12"
# 11 passing

cd capybara && npm test -- --grep "SOA-14"
# 9 passing (orchestrator *Action inventory updated for H4)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H04: no `new AdvanceLedgerAction` in `soa/` | grep **Absent** all `soa/*.js` · test L45–47 | Pass Soft≠Live |
| AC-H04: activity → advance orch API | `advanceLedgerOrchestrator()` L221–231 · L327–332 · L439–441 | Pass Soft≠Live |
| **U-emb** public API | `preflightEmbedded` / `settleEmbedded` L796–824 · factory L1034–1092 · test L34–43 | Pass Soft≠Live |
| AC-H08: thin `AdvanceLedgerAction` lives | `AdvanceLedgerAction.js` L146–151 delegate `_orch()` · test L58–62 | Pass Soft≠Live |
| AC-H09: honesty locks | test L64–67 | Pass Soft≠Live |
| SOA-12 / SOA-14 regression | **11** / **9** pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-14T13:09:21Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**5** cases in `soa16-…-soft.test.js`).

**REQ-21 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Нет behavioral smoke `preflightEmbedded` / `settleEmbedded` (только factory + grep) | Extend `soa16-…-soft.test.js` с mock journal или P5 waive |
| F-COV-02 | Low | `npm test --grep "SOA-16"` → **6** (SOA-14 test title `SOA-16 H4` collides) vs dedicated file **5** | Rename grep tag or document in run-summary |
| F-DOC-01 | Low | Backlog unchecked AC · INDEX L515 await P4 | backlog/INDEX reconcile post-P4 |
| F-DOC-02 | Low | Pipeline story unchecked · t04 README still «Absent» test file | SSOT sync bullrun/tasks |
| F-ARCH-01 | Low | Activity orch still passes `confirmFn` into embedded advance factory L228 — coexist DP-G; не AC-H04 blocker | P5 doc boundary or waive |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 inventory U-emb | Done | **confirmed** advance orch JSDoc L789–811 |
| t02 expose API | Done | **confirmed** `createAdvanceOrchestratorForActivityEmbedded` |
| t03 replace bridge | Done | **confirmed** no Action import · orch callers |
| t04 soft grep | Done | **confirmed** **5** file cases · **F-COV-01/02** |
| t05 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка HYGN/SOA-16 · chronology P4 · таблица §SOA-16 story/gate/t01–t05.