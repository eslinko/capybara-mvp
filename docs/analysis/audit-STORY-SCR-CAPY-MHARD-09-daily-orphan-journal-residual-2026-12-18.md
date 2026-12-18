# P4 Audit — STORY-SCR-CAPY-MHARD-09 (`daily-orphan-journal-residual`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-18
- **UTC run:** 2026-12-18T15:25:22Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-15 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md`
- **AC:** AC-H09-01…03 · REQ-15 coexistence · arch-15/03 · LPOST residual diagnose Soft
- **Pkg tip:** `pkg-000198-20261218-capy-mhard-09-daily-orphan-journal-residual` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md` — **PASS** · `2026-12-18T15:25:22Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261218-1523-capy-mhard-09-p3.md`
- Soft≠Live: Live Pass / REQ-15 Accept / story lifecycle DONE ≠ invent · **no wire fix claimed**

## Scope

Diagnose/honesty for mock e2e residual: `payout.daily` Phase B → `EJOURNAL_PERSIST_FAILED` / `LPOST-02: orphan day with positive debt`. Inventory + residual note + locks (bake OOS). **No** product fix in P3.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "MHARD-09"
# 3 passing @ 2026-12-18T15:25:22Z

cd capybara && npm test -- --grep "LPOST-02d orphan day with debt"
# lpost02-json-mapper-soft.test.js behavioral gate (regression spot-check)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H09-01 inventory | `MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md` path chain · unit t01 | Pass Soft≠Live |
| MCP → daily orch | `executeMoneyToolsFromEnv.js` L127–128 `PAYOUT_DAILY_CONTRACT` → `payoutDailyService` · `payoutDailyOrchestratorService.js` on disk | Pass Soft≠Live |
| LPOST-02 gate | `ledgerJsonMigratePlan.js` L851–870 orphan day · owed > 0 → `planFail` message | Pass Soft≠Live |
| Error surface | `ledgerWriterFromJournalPayload.js` L118–121 `plan.ok` false → `EJOURNAL_PERSIST_FAILED` | Pass Soft≠Live |
| AC-H09-02 residual note | `mhard09-daily-orphan-journal-residual-note.md` data vs code · ≠ invent Pass · unit t02 | Pass Soft≠Live |
| AC-H09-03 locks | note L27–31 bake OOS · REQ-15 · arch §MHARD-09 bake OOS · unit t03 | Pass Soft≠Live |
| Manual cross-ref | `MCP-RAILWAY-HOST.md` MHARD-09 table · arch `03-verify-residual-coexistence.md` L73+ | Pass Soft≠Live |
| Soft assert MHARD-09 | `mhard09-daily-orphan-journal-residual-soft.test.js` **3** cases | Pass Soft≠Live |
| LPOST behavioral (related) | `lpost02-json-mapper-soft.test.js` «orphan day with debt stops plan» L272–289 | Pass Soft≠Live (regression) |
| Distinct from limits | inventory + note · ≠ `EDEBT_LIMITS` class | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-18T15:25:22Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**3** MHARD-09 doc SSOT cases + LPOST-02 gate on disk).

**REQ-15 Accept / Live Pass / story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live). **Fix wave / orphan root-cause hygiene** — **not** claimed closed.

## Findings counts

Crit **0** · High **0** · Med **0** · Low **2** · Info **2**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog AC L33–35 всё ещё `[ ]`; pipeline/backlog handoff AC `[x]` | SSOT reconcile backlog checkboxes (P5 doc) |
| F-COV-01 | Low | MHARD-09 unit — doc/ssot grep only; behavioral orphan gate covered indirectly via `lpost02-json-mapper-soft.test.js`, not linked in MHARD-09 grep | P5 waive (LPOST-02 covered) or cross-ref in inventory |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Baseline e2e mock observation `2026-12-18` not re-run VAL P4 (operator/historical) | Operator reproduce · mock checklist MHARD-08 row |
| F-INFO-02 | Info | Full `npm test` suite not run VAL P4 | CI residual |

## Task / gate alignment (disk)

| Artifact | P3 claim | P4 VAL |
|----------|----------|--------|
| t01 code-path inventory | Done | **confirmed** manual + L870 gate |
| t02 residual note | Done | **confirmed** evidence note + unit t02 |
| t03 Soft≠Live locks | Done | **confirmed** bake OOS + unit t03 |
| t04 story acceptance | TASKED gate OPEN | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun (STORY-SCR-CAPY-MHARD-09)

| Key | Type | Path | Status | Input package | Notes |
|-----|------|------|--------|---------------|-------|
| STORY-SCR-CAPY-MHARD-09 | story | […/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/) | 🟢 P4 PASS Soft≠Live | pkg-000198 active | [audit](./audit-STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual-2026-12-18.md) · **3** grep · await **P5/P8** · ≠ DONE |
| GATE | gate | […/story-acceptance-gate-STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/story-acceptance-gate-STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md) | 🟢 PASS Soft≠Live | pkg-000198 | P4 `2026-12-18T15:25:22Z` |
| t01 | task | […/task-scr-capybara-t01-code-path-inventory-daily-lpost02/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/task-scr-capybara-t01-code-path-inventory-daily-lpost02/) | 🟢 P4 confirmed Soft≠Live | pkg-000198 | AC-H09-01 |
| t02 | task | […/task-scr-capybara-t02-residual-evidence-note-data-vs-code/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/task-scr-capybara-t02-residual-evidence-note-data-vs-code/) | 🟢 P4 confirmed Soft≠Live | pkg-000198 | AC-H09-02 |
| t03 | task | […/task-scr-capybara-t03-soft-ne-live-locks-bake-oos/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/task-scr-capybara-t03-soft-ne-live-locks-bake-oos/) | 🟢 P4 confirmed Soft≠Live | pkg-000198 | AC-H09-03 |
| t04 | task | […/task-scr-capybara-t04-story-acceptance-verification/](epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/task-scr-capybara-t04-story-acceptance-verification/) | 🟢 P4 confirmed Soft≠Live | pkg-000198 | gate PASS |

Обновлено на диске: `capybara/docs/tasks/bullrun-launch-index.md` — шапка MHARD-09 · chronology P4 · таблица §MHARD-09 · gate file PASS