# P4 Audit — STORY-SCR-CAPY-SOA-01 (`shared-soa-di-mapping-compose`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-12
- **UTC run:** 2026-12-12 (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-SOA/stories/STORY-SCR-CAPY-SOA-01-shared-soa-di-mapping-compose/STORY-SCR-CAPY-SOA-01-shared-soa-di-mapping-compose.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-statement-wave/STORY-SCR-CAPY-SOA-01-shared-soa-di-mapping-compose.md`
- **AC:** backlog AC + REQ-18 AC-S03/S04/S08 · arch DP1/DP2/DP7/DP8
- **Pkg tip:** `pkg-000158-20261212-capy-soa-01-shared-soa-di-mapping-compose` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-01-shared-soa-di-mapping-compose.md` — PASS Soft≠Live · `2026-12-12T16:13:09Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261212-1613-capy-soa-01-shared-soa-di-mapping-compose.md`
- Soft≠Live: Live Pass / REQ-18 Accept / Phase 4 Done (AC-S08) ≠ invent

## Scope

`packages/core/src/soa/`: `composeSharedSoaServicesFromEnv` · `readSupabaseConfigFromEnv` · `SoaMappingStore` · `core.soa` export (`packages/core/src/index.js` L11). Reuse `resolveJournalStoreFromEnv` + `withSupabaseKeyAlias` from `composeJournalStore.js`. OOS: MCP `statement.report` · host/CLI facade wire (SOA-03) · Live Pass.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-01
# 6 passing @ P4 VAL
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| Shared services module Present | `packages/core/src/soa/` · `soa/index.js` | Pass Soft≠Live |
| `core.soa` export | `packages/core/src/index.js` L11 · test L17–20 | Pass Soft≠Live |
| DI Supabase + alias | `composeSharedSoaServices.js` L23–33 · L46–56 · test L31–42 | Pass Soft≠Live |
| Fail-closed no NDJSON SoT | `assertSoaCompose` L70–80 · `FAIL_CLOSED_MSG` L16–17 · tests L44–56 · L80–87 | Pass Soft≠Live |
| `requireDurableSoa` / `gfl_reality` fail-closed journal | L49–63 · test L80–87 | Pass Soft≠Live |
| Mapping store register/resolve | `SoaMappingStore.js` L22–45 · tests L23–28 · L72–77 | Pass Soft≠Live |
| AC-S04 layer reads `.env` SUPABASE keys | `readSupabaseConfigFromEnv` · alias test | Pass Soft≠Live · no live PG |
| «usable from CLI and host» | **0** `grep composeSharedSoaServices` in `host/` · `scripts/` | Pass shell · **F-COV-01** (wire Absent; export-only) |
| AC-S08 ≠ REQ-18 Accept | tests Soft only · no Live verify VAL | Pass documented OOS |
| Pipeline §Verified «Absent» | STORY pipeline L31–35 vs `soa/` on disk | **F-DOC-01** Low |
| Backlog SSOT | backlog Meta Todo · AC `[ ]` · §Verified Absent L25–26 | **F-DOC-02** Low |
| §Точки «path at implement» | pipeline L47 vs fixed `soa/` path | **F-DOC-03** Low |
| Full `npm test` suite | not run VAL P4 | **F-INFO-01** Info |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-12T16:13:09Z`) Soft≠Live · **VAL code-backed AC:** **yes** (soa module + **6** grep tests).

**REQ-18 Accept / story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Нет integration call-sites в `host/` / `scripts/` — только `require('…/core').soa` в unit; «wire Absent» в deepen согласован с SOA-03 | SOA-03 facade grep или OP P5 waive как foundation-only |
| F-DOC-01 | Low | Pipeline §Verified «Shared SOA layer: Absent» при `[x]` AC и модуле `soa/` | SSOT sync pipeline §Verified post-P3 |
| F-DOC-02 | Low | Backlog decision_ref: Todo · unchecked AC · §Verified stale | backlog/INDEX reconcile с pipeline P3 |
| F-DOC-03 | Low | §Точки всё ещё «exact path at implement» без `packages/core/src/soa/` | Doc path sync |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full-suite не в scope SOA-01 grep · operator residual | CI / full npm test · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 shared-services-module-shell | Done | **confirmed** |
| t02 di-supabase-compose-fail-closed | Done | **confirmed** |
| t03 mapping-store-skeleton | Done | **confirmed** |
| t04 soft-unit-mapping-fail-closed | Done | **confirmed** 6 pass |
| t05 gate verification | Done PASS | **confirmed** · **F-COV-01** wire |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-01 · chronology P4 · таблица story/t01–t05.