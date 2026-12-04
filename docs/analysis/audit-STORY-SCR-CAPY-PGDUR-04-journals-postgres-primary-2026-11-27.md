# P4 Audit — STORY-SCR-CAPY-PGDUR-04 (Journals Postgres primary)

- **Тип:** hard audit code vs AC · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-PGDUR-04-….md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md)
- **Pkg tip:** `pkg-000101-20261127-capy-pgdur-04-journals-postgres-primary`
- **Bullrun ($bullrun):** [`run-summary-20261127-1844-….md`](../tasks/run-reports/run-summary-20261127-1844-STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary/story-acceptance-gate-STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md) → P3 **PASS** `2026-11-27T18:44:04Z` · OPEN=0 · npm 594
- **Deliverables:** `journals/` · `ndjsonLogWriter` / `advanceWriter` / `debtWriter` · `PGDUR-JOURNALS-NDJSON-RESIDUAL.md`
- **Метод:** Read/Grep + mocha PGDUR-04 + `npm test` · Soft≠Live · live read → PGDUR-05
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-P04 · NDJSON not sole SoT · t01–t04 | story §Acceptance Criteria / Technical subtasks |
| OOS | Mandatory NDJSON import · Mongo · invent table names · invent Live Pass |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-P04 activity → primary table + mode | `PostgresJournalStore.appendActivity` → `activity_journal_entries` · `ndjsonLogWriter` `journalStore` branch · harness | **Pass** |
| AC-P04 advance → primary + mode | `appendAdvance` → `advance_journal_entries` · `advanceWriter` `backend: postgres` · harness gfl_reality | **Pass** |
| AC-P04 debt → primary + mode | `appendDebt` → `debt_journal_entries` · `debtWriter` · harness mock | **Pass** |
| mode ∈ {mock, gfl_reality} | `journalMode.js` `assertJournalMode` · harness reject `prod` | **Pass** |
| New writes ≠ NDJSON sole SoT when store Present | `ndjsonLogWriter` skips `appendFile` when `journalStore` · returns `postgres:activity_journal_entries…` · residual manual | **Pass** |
| NDJSON residual honesty / docs alone ≠ Done | `docs/manuals/PGDUR-JOURNALS-NDJSON-RESIDUAL.md` · harness honesty · live → PGDUR-05 | **Pass** |
| Suite | PGDUR-04 harness **6/6** · `npm test` **594** | **Pass** |

**AC verdict: Pass. OPEN = 0.**

**Verdict: PASS**

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-PGDUR-04 | 🟢 Done · OPEN=0 · npm 594 | **Confirm Done** · journals primary Soft≠Live |
| t01 activity-writer-postgres | 🟢 Done | **Confirm Done** |
| t02 advance-writer-postgres | 🟢 Done | **Confirm Done** |
| t03 debt-writer-postgres | 🟢 Done | **Confirm Done** |
| t04 ndjson-residual-honesty | 🟢 Done | **Confirm Done** |
| Incomplete TASKED | — | **0** |

---

## 2. Findings by severity

| Severity | OPEN | CLOSED |
|----------|------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 0 | 0 |
| Low | 0 | 0 |
| Info | 0 | 0 |

### Residual (not OPEN TASKED)

| ID | Note | How close (disposition only) |
|----|------|------------------------------|
| F-INFO-01 | Soft≠Live: unit/docs ≠ invent Live Pass / REQ-12 Done · live journal read → PGDUR-05 | Evidence-gated PGDUR-05 — do not invent |
| F-INFO-02 | Without `journalStore`, NDJSON file path remains (coexistence) | By design Soft residual · inject required for Postgres primary |
| F-INFO-03 | Dual-write / bulk NDJSON import not required | Story OOS · residual manual |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Invent mode outside lock | **None** (assert throws) |
| NDJSON sole SoT when journalStore Present | **None** (file write skipped) |
| Full `npm test` green (594) | **Confirm** |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · may P7 skip / Done / P8 per OP (VAL does not advance).
- No code patches; no invent Live Pass / REQ-12 Done.
