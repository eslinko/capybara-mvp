# P4 Audit — STORY-SCR-CAPY-MHARD-07 (`debt-summary-limits-read-failsoft`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-18
- **UTC run:** 2026-12-18T15:10:22Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-15 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md`
- **AC:** AC-H07-01…04 · REQ-15 coexistence · arch-15/03 · MHARD-01 read-only carve-out spirit Soft
- **Pkg tip:** `pkg-000194-20261218-capy-mhard-07-debt-summary-limits-read-failsoft` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md` — **PASS** · `2026-12-18T15:10:22Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261218-1507-capy-mhard-07-p3.md`
- Soft≠Live: Live Pass / REQ-15 Accept / story lifecycle DONE ≠ invent

## Scope

`debt.summary` must not fail `EDEBT_LIMITS` when journal read succeeds and limits file absent (gadget path fail-soft); debt mutate paths stay fail-closed; inventory + manuals/arch honesty.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "MHARD-07"
# 3 passing @ 2026-12-18T15:10:22Z

cd capybara && npm test -- --grep "MHARD-05"
# 4 passing (regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H07-01 inventory | `task-scr-capybara-t01-…/summary-vs-mutate-limits-inventory-soft.md` · arch `03-verify-residual-coexistence.md` L54–62 · unit t01 grep | Pass Soft≠Live |
| AC-H07-02 fail-soft wire | `debtLedgerReadService.js` L205–216: `FAILSOFT_GADGET_MINUTES='60'` · catch `error?.code !== 'EDEBT_LIMITS'` rethrow · unit t02 `executeDebtAdvanceReadFromEnv` missing `limitsPath` | Pass Soft≠Live |
| AC-H07-03 mutate fail-closed | `debtLimits.js` L139–146 ENOENT → `limitsError` code `EDEBT_LIMITS` · orch `loadDebtLimitsFile` L215/417/1247 · unit t03 `debt.create` | Pass Soft≠Live |
| AC-H07-04 soft + manual | `mhard07-debt-summary-failsoft-soft.test.js` **3** cases · `MCP-RAILWAY-HOST.md` L29 MHARD-07 row | Pass Soft≠Live |
| Align `debt.show` | `runDebtShowRead` — no `loadDebtLimitsFile` (L240+) | Pass Soft≠Live |
| ENOENT → EDEBT_LIMITS chain | Missing file → `limitsError` → caught only when `code === 'EDEBT_LIMITS'` in summary | Pass Soft≠Live |
| Dep MHARD-05 | **4** grep MHARD-05 pass | No regression |
| Dep MHARD-06 (soft) | Orthogonal bake; manual notes bake preferred | N/A product wire |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-18T15:10:22Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**3** cases in `mhard07-debt-summary-failsoft-soft.test.js`).

**REQ-15 Accept / Live Pass / story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog `Verified current state` L26–30 всё ещё описывает **pre-P3** поведение (`debt.summary` → `EDEBT_LIMITS`), хотя AC L33–37 `[x]` | Retarget backlog §Verified current state к post-P3 code facts (P5 t07-style SSOT или waive doc-only) |
| F-DOC-02 | Low | Pipeline story `Technical subtasks` таблица L59–65 **🔵 Todo** противоречит meta `P3 Done` и фактическому wire | Sync pipeline story task table vs t01–t04 Done |
| F-COV-01 | Low | Mutate fail-closed проверен только `debt.create` (t03); inventory naming repay/forgive — нет отдельных grep под MHARD-07 | Optional extra unit для одного repay path или P5 waive (shared `loadDebtLimitsFile` orch) |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | t02 не assert-ит явно gadget minutes `60` — только наличие `gadgets` / `gadgetHistory` | Tighten assertion или оставить как residual |
| F-INFO-02 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 claim | P4 VAL |
|----------|----------|--------|
| t01 inventory | Done | **confirmed** artifact + arch MHARD-07 |
| t02 fail-soft wire | Done | **confirmed** `debtLedgerReadService.js` L205–216 |
| t03 mutate fail-closed | Done | **confirmed** t03 unit + orch loader |
| t04 soft unit + manual | Done | **confirmed** manual L29 + test t01+t04 |
| t05 story acceptance | TASKED gate OPEN | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun (STORY-SCR-CAPY-MHARD-07)

| Key | Type | Path | Status | Input package | Notes |
|-----|------|------|--------|---------------|-------|
| STORY-SCR-CAPY-MHARD-07 | story | […/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/) | 🟢 P4 PASS Soft≠Live | pkg-000194 active | [audit](./audit-STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft-2026-12-18.md) · **3** grep · await **P5/P8** · ≠ DONE |
| GATE | gate | […/story-acceptance-gate-STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/story-acceptance-gate-STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md) | 🟢 PASS Soft≠Live | pkg-000194 | P4 `2026-12-18T15:10:22Z` |
| t01 | task | […/task-scr-capybara-t01-inventory-summary-vs-mutate-loaders/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/task-scr-capybara-t01-inventory-summary-vs-mutate-loaders/) | 🟢 P4 confirmed Soft≠Live | pkg-000194 | AC-H07-01 |
| t02 | task | […/task-scr-capybara-t02-debt-summary-failsoft-wire/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/task-scr-capybara-t02-debt-summary-failsoft-wire/) | 🟢 P4 confirmed Soft≠Live | pkg-000194 | AC-H07-02 wire |
| t03 | task | […/task-scr-capybara-t03-mutate-fail-closed-verify/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/task-scr-capybara-t03-mutate-fail-closed-verify/) | 🟢 P4 confirmed Soft≠Live | pkg-000194 | AC-H07-03 |
| t04 | task | […/task-scr-capybara-t04-soft-unit-manual-honesty/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/task-scr-capybara-t04-soft-unit-manual-honesty/) | 🟢 P4 confirmed Soft≠Live | pkg-000194 | AC-H07-04 |
| t05 | task | […/task-scr-capybara-t05-story-acceptance-verification/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/task-scr-capybara-t05-story-acceptance-verification/) | 🟢 P4 confirmed Soft≠Live | pkg-000194 | gate PASS |

Обновлено на диске: `capybara/docs/tasks/bullrun-launch-index.md` — шапка MHARD-07 · chronology P4 · таблица §MHARD-07 · gate file PASS