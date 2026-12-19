# P4 Audit — STORY-SCR-CAPY-LPOST-14 (`daily-payout-persist-plan`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-19
- **UTC run:** 2026-12-19T15:12:00Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · RO · **≠ mark story lifecycle DONE** · **≠ invent LPOST Pass / REQ-17 Accept / Live Pass**
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-14-daily-payout-persist-plan/STORY-SCR-CAPY-LPOST-14-daily-payout-persist-plan.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-14-daily-payout-persist-plan.md`
- **Pkg tip:** `pkg-000208-20261219-capy-lpost-14-daily-payout-persist-plan` (active)
- **Gate (post-P4 VAL):** **PASS** Soft≠Live · `2026-12-19T15:12:00Z` (sync handoff OP)
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261219-1510-capy-lpost-14-p3.md`
- **Blocks pointer only:** MHARD-14 Phase B persist — **not** audited here

## Scope

Runtime action-2 persist presents covered `day` rows and covering `payment` in **one** `buildLedgerMigratePlan` call; lone orphan `day` still LPOST-02 fail; migrate/files path unchanged; silent LPOST-02 disable forbidden; tip no flip LPOST-02/04/06/10.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "LPOST-14"
# 5 passing @ 2026-12-19T15:12:00Z

cd capybara && npm test -- --grep "MHARD-13"
# 3 passing (persist-path regression)
```

## Disk vs OP facts (contradictions)

| Artifact | OP fact (stale scaffold) | VAL on disk |
|----------|---------------------------|-------------|
| Pipeline Meta | await **OP P2** | **P3 product present** · bullrun P3 Done `15:10:15Z` |
| Pipeline subtasks t01–t05 | Todo await P2 | **Product + unit closed** (bullrun 🟢 P3) |
| Gate file | OPEN · **await P2 execute** | AC **implemented** in unit · gate rows still OPEN |
| Backlog Verified state | «Product code Absent in materialize» · covering persist **Absent** | **Present:** batch writer + `appendActivityBatch` path |
| Backlog AC | `[ ]` all | **≠** synced · tests cover AC |

## Facts (code vs AC)

| AC | Evidence | P4 VAL |
|----|----------|--------|
| AC-L14-01 covered persist ok | `ndjsonLogWriter.js` L124–148 `activityAppends` → `appendActivityBatch` · `writeActivityJournalPayloadBatch` L83–108 single `buildLedgerMigratePlan(events)` · test t01 `appendDailyPaymentsLog` → allowances/postings | **Pass** Soft≠Live |
| AC-L14-02 lone day fail | test t02 `payment: null` → `EJOURNAL_PERSIST_FAILED` / orphan message | **Pass** |
| AC-L14-03 migrate orphan red | test t02 `buildLedgerMigratePlan` lone day · `ledgerMigrateRunner` unchanged batch-from-files | **Pass** |
| AC-L14-04 writer/store persist | test t01 exercises `PostgresJournalStore` + batch; test t03 **grep** `appendActivityBatch` / `writeActivityJournalPayloadBatch` vs MemoryJournalStore | **Partial** — behavioral batch persist **yes** (t01); t03 AC body **grep-only** |
| AC-L14-05 gate lock | `ledgerJsonMigratePlan.js` L870 `orphan day with positive debt` · no silent-disable grep journals dir | **Pass** |
| tip no flip | LPOST-02 gate text unchanged L870 · no disable patches in journals grep | **Pass** (spot) · backlog tip row **unsynced** |
| Fallback per-day persist | `ndjsonLogWriter.js` L149–152 loop `appendActivity` when no batch | **Present** (compat) |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS** Soft≠Live (unit-backed AC) · **≠** LPOST Accept · **≠** REQ-17 Accept · **≠** Live Pass · **≠** lifecycle DONE

**Product AC/DoD (VAL code-backed):** **yes** (`5` LPOST-14 tests)  
**Gate on disk:** **OPEN** (await P2 text) — **VAL PASS** pending OP sync

## Findings counts

Crit **0** · High **0** · Med **0** · Low **4** · Info **1**

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog AC L53–58 `[ ]` · Verified state still «product absent» / covering persist absent | P5 backlog SSOT sync |
| F-DOC-02 | Low | Pipeline story L8 **await P2** · subtask table L77–82 **Todo await P2** vs P3 execute on disk | P5 pipeline sync |
| F-DOC-03 | Low | Gate file **OPEN** · «await P2 execute» · AC table OPEN | P5 gate sync **PASS** Soft≠Live |
| F-COV-01 | Low | **AC-L14-04** test t03 asserts **source grep** only (Postgres vs Memory batch symbols) · ≠ runtime assert MemoryJournalStore cannot batch | P5 waive or add negative behavioral test |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | t01 uses `MemoryLedgerMigrateStore` as Postgres client shim — **≠** live postgres integration | Document Soft≠Live unit contour |

## Task / gate alignment

| Artifact | Bullrun P3 | P4 VAL |
|----------|------------|--------|
| t01 persist batch | P3 CLOSED | **confirmed** AC-L14-01 |
| t02 orphan + migrate | P3 CLOSED | **confirmed** AC-L14-02/03 |
| t03 persist regression | P3 CLOSED | **confirmed** partial F-COV-01 |
| t04 gate lock | P3 CLOSED | **confirmed** AC-L14-05 |
| t05 arch | P3 CLOSED | arch `05-daily-payout-persist-lpost-plan.md` cites lpost14 test |
| t06 acceptance | gate OPEN | VAL gate **PASS** · await P5/P8 |
| Pipeline Meta | (stale P2) | **desync** F-DOC-02 |

## Bullrun (`capybara/docs/tasks/bullrun-launch-index.md` — актуализация для отчёта)

| Key | Status (post-P4 VAL) | Notes |
|-----|----------------------|-------|
| STORY-SCR-CAPY-LPOST-14 | P4 **PASS** Soft≠Live `15:12:00Z` | [audit](./capybara-lpost-14-daily-payout-persist-plan-p4-audit.md) · **5** grep · feeds MHARD-14 · ≠ DONE |
| GATE | **PASS** (sync) | OPEN on disk |
| t01–t05 | P4 **confirmed** | batch persist product |
| t06 | P4 VAL PASS | await P5/P8 |
| pkg-000208 | active | P3 `15:10:15Z` |

**Suggested §Now:** P4 VAL PASS · gate sync · await **P5** doc · ≠ LPOST Pass

*VAL-only deliverable; bullrun/gate/backlog sync — handoff OP.*