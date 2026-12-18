# P4 Audit — STORY-SCR-CAPY-MHARD-08 (`mock-e2e-revalidate-after-bake`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-18
- **UTC run:** 2026-12-18T15:16:22Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-15 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md`
- **AC:** AC-H08-01…03 · REQ-15 coexistence · arch-15/03 · operator mock window Soft
- **Pkg tip:** `pkg-000196-20261218-capy-mhard-08-mock-e2e-revalidate-after-bake` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md` — **PASS** · `2026-12-18T15:16:22Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261218-1514-capy-mhard-08-p3.md`
- Soft≠Live: Live Pass / REQ-15 Accept / story lifecycle DONE ≠ invent · **filled operator evidence ≠ in repo scope**

## Scope

Docs/ops SSOT: ordered mock-window checklist after MHARD-06 bake; pass/fail evidence template; restore `gfl_reality` / mock-only locks. **No** product wire · **no** VAL live Railway run.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "MHARD-08"
# 3 passing @ 2026-12-18T15:16:22Z

cd capybara && npm test -- --grep "MHARD-06|MHARD-07"
# 7 passing (MHARD-06/07 regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H08-01 checklist SSOT | `MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md` L29–43 ordered steps · unit t01 | Pass Soft≠Live |
| AC-H08-01 tool chain | Checklist: Bearer · `family.check` · `debt.summary` · `debt.create` A/B · `advance.issue` · `activity.validate_payout` | Pass Soft≠Live |
| AC-H08-02 evidence template | `docs/manuals/evidence/mhard08-mock-e2e-revalidate-template.md` pass/fail matrix L20–30 · unit t02 | Pass Soft≠Live |
| AC-H08-03 locks | Checklist L13–21 · steps 9 restore `gfl_reality` · MHARD-09 orphan note · unit t03 | Pass Soft≠Live |
| Manual cross-ref | `MCP-RAILWAY-HOST.md` L34–41 MHARD-08 table | Pass Soft≠Live |
| Arch cross-ref | `03-verify-residual-coexistence.md` MHARD-08 section · unit t03 | Pass Soft≠Live |
| DualAuth SSOT | `MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md` exists · checklist L21 | Pass Soft≠Live |
| Soft assert | `mhard08-mock-e2e-revalidate-after-bake-soft.test.js` **3** cases | Pass Soft≠Live |
| Dep MHARD-06/07 | checklist depends note · MHARD-06/07 **7** grep regression pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-18T15:16:22Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**3** doc grep cases).

**REQ-15 Accept / Live Pass / story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live). **Operator mock-window execution** — **not** claimed Pass (template unfilled on disk).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **2** · Info **2**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | `task-scr-capybara-t02-…/README.md` L21 всё ещё «template **Absent** (P3)» при файле на диске | Sync task README Code Facts vs P3 Done |
| F-DOC-02 | Low | Backlog §Verified L26 baseline перечисляет `pool.charge`/`capy.sweep` PASS; checklist AC-H08-01 / evidence matrix их **не** включают | Align baseline narrative или явная scope note в backlog (P5 doc) |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Нет committed filled evidence row (operator execute OOS P3 wire) | Operator run + optional evidence file off-repo |
| F-INFO-02 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 claim | P4 VAL |
|----------|----------|--------|
| t01 checklist SSOT | Done | **confirmed** checklist + unit t01 |
| t02 evidence template | Done | **confirmed** template + unit t02 |
| t03 Soft≠Live locks | Done | **confirmed** locks + unit t03 |
| t04 story acceptance | TASKED gate OPEN | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun (STORY-SCR-CAPY-MHARD-08)

| Key | Type | Path | Status | Input package | Notes |
|-----|------|------|--------|---------------|-------|
| STORY-SCR-CAPY-MHARD-08 | story | […/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/) | 🟢 P4 PASS Soft≠Live | pkg-000196 active | [audit](./audit-STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake-2026-12-18.md) · **3** grep · await **P5/P8** · ≠ DONE |
| GATE | gate | […/story-acceptance-gate-STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/story-acceptance-gate-STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md) | 🟢 PASS Soft≠Live | pkg-000196 | P4 `2026-12-18T15:16:22Z` |
| t01 | task | […/task-scr-capybara-t01-checklist-ssot-mock-e2e/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/task-scr-capybara-t01-checklist-ssot-mock-e2e/) | 🟢 P4 confirmed Soft≠Live | pkg-000196 | AC-H08-01 |
| t02 | task | […/task-scr-capybara-t02-evidence-template-pass-fail/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/task-scr-capybara-t02-evidence-template-pass-fail/) | 🟢 P4 confirmed Soft≠Live | pkg-000196 | AC-H08-02 |
| t03 | task | […/task-scr-capybara-t03-soft-ne-live-locks-restore-mode/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/task-scr-capybara-t03-soft-ne-live-locks-restore-mode/) | 🟢 P4 confirmed Soft≠Live | pkg-000196 | AC-H08-03 |
| t04 | task | […/task-scr-capybara-t04-story-acceptance-verification/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/task-scr-capybara-t04-story-acceptance-verification/) | 🟢 P4 confirmed Soft≠Live | pkg-000196 | gate PASS |

Обновлено на диске: `capybara/docs/tasks/bullrun-launch-index.md` — шапка MHARD-08 · chronology P4 · таблица §MHARD-08 · gate file PASS