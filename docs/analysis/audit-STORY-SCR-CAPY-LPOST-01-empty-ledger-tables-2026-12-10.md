# P4 Audit — STORY-SCR-CAPY-LPOST-01 (Пустые таблицы проводок и документов)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-10
- **UTC run:** 2026-12-10T16:17:21Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-01-empty-ledger-tables/STORY-SCR-CAPY-LPOST-01-empty-ledger-tables.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-01-empty-ledger-tables.md`
- **AC:** AC-LPOST-01a · AC-LPOST-01b (schema) · AC-LPOST-01c Soft≠Live
- **Pkg tip:** `pkg-000146-20261210-capy-lpost-01-empty-ledger-tables` (`capybara-active-package.current.yaml` **active**)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-01-empty-ledger-tables.md` — PASS Soft≠Live · `2026-12-10T16:15:59Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261210-1615-capy-lpost-01-empty-ledger-tables.md`
- Soft≠Live: Live migrate ≠ invent Pass · REQ-17 Done ≠ invent

## Scope

Одна миграция: пустые 8 таблиц REQ-17 §4; constraints в DDL; без `family_id`; без изменения journals/view. OOS: Live apply · migrate/writers · REQ-17 lifecycle Done.

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-01a eight tables | `supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql` — 8× `create table` L5–146 (`posting` … `advance`) | Pass Soft≠Live |
| AC-LPOST-01a journals file untouched | `20261127175331_pgdur01_proof_and_journals.sql` — no `posting`/`lpost` refs (VAL rg) | Pass Soft≠Live |
| AC-LPOST-01b amount_raw > 0 | `posting` L20 · `debt` L88 · `advance` L150 CHECKs | Pass Soft≠Live |
| AC-LPOST-01b distinct memberships | `posting_distinct_memberships` L29 | Pass Soft≠Live |
| AC-LPOST-01b repay posting_id | `debt_event_repay_requires_posting` L124–126 · unique partial index L132–134 | Pass Soft≠Live |
| AC-LPOST-01b advance postings | `issue_posting_id` NOT NULL L153 · unique indexes L164–167 | Pass Soft≠Live |
| AC-LPOST-01b tx_hash gfl_reality rule | `tx_hash` nullable L22 · comment L35–36 · residual → LPOST-02/04 | Schema partial (by design) · Pass scope Soft≠Live |
| AC-LPOST-01c no family_id | migration — **0** `family_id` (VAL rg) | Pass Soft≠Live |
| FK memberships | refs `public.memberships (id)` L18–19 et al. · `memberships` in `20261127175330_pgdur01_identity_tables.sql` L19 | Pass Soft≠Live |
| v_child_ledger_columns unchanged | not referenced in LPOST-01 migration | Pass Soft≠Live |
| Honesty residual | `docs/manuals/evidence/lpost01-empty-ddl-soft-ne-live-residual.md` | Pass Soft≠Live |
| Live migrate / REQ-17 Done | residual · gate OPEN | Residual OK · ≠ invent |
| Dedicated unit tests | `capybara/tests` — **0** `LPOST-01` matches | OOS DDL-only story |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate):** **yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **2** · Info **1**

### Gaps (≠ invent Live migrate / REQ-17 Done Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog source §Technical subtasks t01/t02 still **Todo** vs pipeline P3 Done + migration Present | TASKED backlog sync **or** WAIVE `backlog snapshot` |
| F-DOC-02 | Low | `backlog-stories/capybara-ledger-postings-and-documents/INDEX.md` row LPOST-01 still **Todo** vs tip P3 Done | TASKED INDEX sync **or** WAIVE working-doc |

### Residual Soft≠Live (OOS · documented)

- Live Supabase apply migration **Absent** · `gfl_reality`+`posted` `tx_hash` enforcement **LPOST-02/04** (not LPOST-01 DDL gap)

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | No automated SQL/schema test in repo for migration | Acceptable for empty-DDL story; OP may WAIVE at P5 |

## Regressions

- **None observed** — additive migration only; legacy journal tables and JNORM view migrations not edited.

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-LPOST-01 | Done P3 · await P4 | **Confirmed** P3 `2026-12-10T16:15:59Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** code-backed |
| t01–t04 | Done P3 | **Confirmed** on disk |
| Актуальная точка | await P4 | **Updated** post-audit |

## Disposition readiness

- OPEN invent product Med+ = **0** → gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-DOC-02
- **P5 APPLY:** `2026-12-10T16:18:45Z` · F-DOC-01/02 → **t05** TASKED · F-INFO-01 **WAIVED** · [`p5-lpost01-gap-decision-20261210.md`](../tasks/run-reports/p5-lpost01-gap-decision-20261210.md) Soft≠Live

**P6 gap close:** `2026-12-10T16:19:36Z` · F-DOC-01/02 **CLOSED** (t05) · [`run-summary-20261210-1619-capy-lpost-01-ssot-followup.md`](../tasks/run-reports/run-summary-20261210-1619-capy-lpost-01-ssot-followup.md) Soft≠Live

**Next (VAL does not advance phase):** OP **P7** reaudit LPOST-01 Soft≠Live · tip **pkg-000146** immutable Soft≠Live