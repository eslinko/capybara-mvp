# P4 Audit — STORY-SCR-CAPY-SOA-17 (`command-first-debt-advance`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-18
- **UTC run:** 2026-12-18T10:11:05Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-21 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-17-command-first-debt-advance/STORY-SCR-CAPY-SOA-17-command-first-debt-advance.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-17-command-first-debt-advance.md`
- **AC:** REQ-21 AC-H01 · AC-H08 · AC-H09 · arch DP-3/9 H1
- **Pkg tip:** `pkg-000181-20261214-capy-soa-17-command-first-debt-advance` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-17-command-first-debt-advance.md` — **PASS** · `2026-12-18T10:11:05Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261214-1325-capy-soa-17-command-first-debt-advance.md`
- Soft≠Live: Live Pass / REQ-21 Accept / story lifecycle DONE ≠ invent

## Scope

Retire domain `*CommandToEnvShim` / `this.env` bag in debt/advance orchestrator rules · body reads `this.command` · env→command only FromEnv / thin Action / edge adapters · read helpers without shim rehydrate.

## Commands (VAL)

```bash
cd capybara && npx mocha tests/unit/soa17-command-first-debt-advance-soft.test.js --config tests/.mocharc.json
# 5 passing @ 2026-12-18T10:11:05Z

cd capybara && npm test -- --grep "SOA-17"  # 5 passing
cd capybara && npm test -- --grep "SOA-10 debt"  # 8 passing
cd capybara && npm test -- --grep "SOA-11 advance"  # 8 passing
cd capybara && npm test -- --grep "SOA-16"  # 7 passing @ P4 VAL (was 6 @ P3 run-summary)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H01 debt: no `debtLedgerCommandToEnvShim` / `this.env` in orch | `debtLedgerOrchestratorService.js` ctor L128–133 `options.command` \| `debtLedgerCommandFromEnv` · grep **Absent** shim name · grep **Absent** `\bthis.env\b` · test L19–24 | Pass Soft≠Live |
| AC-H01 advance: same | `advanceLedgerOrchestratorService.js` L123–127 · test L26–31 | Pass Soft≠Live |
| Rule body uses command fields | debt e.g. L186 `this.command.child` · L420 `this.command.op` · advance L330 `this.command.advanceId` | Pass Soft≠Live |
| t04 read edge | `debtLedgerReadService.js` L189–191 `debtReadChildName(deps)` · grep **Absent** `debtLedgerCommandToEnvShim` in read modules · test L33–38 | Pass Soft≠Live |
| Transport FromEnv only at edge | `executeDebtAdvanceMutateFromEnv.js` L123–141 passes `command: *FromEnv(...)` · grep **Absent** `CommandToEnvShim` in `executeDebtAdvanceReadFromEnv.js` | Pass Soft≠Live |
| SOA-16 coexistence | `createAdvanceOrchestratorForActivityEmbedded` L1054–1060 `command: advanceLedgerCommandFromEnv({...})` not raw `env:` · test L41–45 | Pass Soft≠Live |
| AC-H09 honesty locks | test L47–50 | Pass Soft≠Live |
| SOA-10/11 regression | **8** / **8** pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-18T10:11:05Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**5** cases in `soa17-…-soft.test.js`).

**REQ-21 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **4** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-ARCH-01 | Low | Debt orch rule body still falls back via `transportEnvText('CAPYBARA_*')` when command field empty (e.g. L535, L760, L1284) — documented L148–159 as legacy transport, not full field migration | Extend command map + drop fallbacks or P5 doc/waive per arch `02` coexistence |
| F-COV-01 | Low | Soft suite grep/static only; no behavioral mutate with `options.command` object | Extend `soa17-…-soft.test.js` mock command path or P5 waive |
| F-DOC-01 | Low | Backlog meta still 🔵 Todo pre-P4 | backlog/INDEX reconcile post-P4 |
| F-DOC-02 | Low | Pipeline t06 gate OPEN on disk pre-P4 VAL | SSOT sync bullrun/gate (P4) |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 command field map | Done | **confirmed** `debtLedgerCommand.js` / `advanceLedgerCommand.js` as-is exports |
| t02 debt command-first | Done | **confirmed** ctor + `this.command` paths |
| t03 advance command-first | Done | **confirmed** + embedded factory command |
| t04 read edge | Done | **confirmed** summary path |
| t05 soft verify | Done | **confirmed** **5** grep · **F-COV-01** |
| t06 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка HYGN/SOA-17 · chronology P4 · таблица §SOA-17 story/gate/t01–t06.