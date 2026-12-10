# P4 Audit — STORY-SCR-CAPY-LPOST-04 (Действия пишут проводку и документы)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-10
- **UTC run:** 2026-12-10T16:57:32Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-04-writers-posting-documents/STORY-SCR-CAPY-LPOST-04-writers-posting-documents.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-04-writers-posting-documents.md`
- **AC:** AC-LPOST-04a–d · REQ-17 §3 · `01-target-store-and-seams.md`
- **Pkg tip:** `pkg-000149-20261210-capy-lpost-04-writers-posting-documents` (`capybara/docs/tasks/capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-04-writers-posting-documents.md` — PASS Soft≠Live · `2026-12-10T16:55:48Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261210-1655-capy-lpost-04-writers-posting-documents.md`
- Soft≠Live: Live action write ≠ invent Pass · REQ-17 Done ≠ invent · list/upsert legacy residual until LPOST-05/06

## Scope

Действия 1–4, 6, 7 → §4 через `ledgerWriterFromJournalPayload` + `PostgresJournalStore.append*`. OOS: migrate CLI (LPOST-03) · `--drop-old` (LPOST-06) · `v_child_ledger_columns` body (LPOST-05).

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-04
# 7 passing (2026-12-10T16:57:32Z)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-04a sweep / pool_charge | `writeActivityJournalPayload` + LPOST-02 plan · tests sweep · ndjson `charge` → `postgres:ledger` | Partial Pass Soft≠Live |
| AC-LPOST-04a daily_payout | `ndjsonLogWriter` payment → `appendActivity` · plan `payment` branch · **no** LPOST-04 test with `paid_total` &gt; 0 | **Unverified** |
| AC-LPOST-04a activity_payout + advance_settle | `ActivityPayoutAction` uses journal seam (grep) · **no** LPOST-04 test | **Unverified** |
| AC-LPOST-04a debt_repay / advance issue·settle | `writeDebtJournalPayload` repay-settled via plan · `writeAdvanceJournalPayload` issue/settle-settled via plan · **no** LPOST-04 tests | **Unverified** |
| AC-LPOST-04b day / debt create / advance forgive no posting | tests t03/t05/t06 · plan `day` orphan path | Pass Soft≠Live |
| AC-LPOST-04c append* → §4 not legacy insert | `PostgresJournalStore` L161–235 → `ledgerWriterFromJournalPayload` · no `.from(TABLES.*)` on append | Pass (append path) Soft≠Live |
| AC-LPOST-04c legacy names absent in writer seam | test t01 scans **only** `ledgerWriterFromJournalPayload.js` | Partial |
| AC-LPOST-04c store still names legacy tables | `LEGACY_JOURNAL_TABLES` L14–21 · `list*` · `upsertNormalized*` L350–402 | Residual · LPOST-06 gate Soft≠Live |
| AC-LPOST-04d gfl_reality no client | `resolveJournalStore` + `FailClosedJournalStore` test t07 | Pass Soft≠Live |
| debt_event kinds vs DDL | writer `kindMap` L139–152: `create`→**`open`**, `sanction-add`→**`sanction`** vs migration CHECK L99–113 (`create`, `sanction_add`, …) | **Fail** |
| Gate vs VAL | gate PASS · debt kinds + coverage gaps | Partial |

**OPEN invent product code (Crit/High/Med) = 2**

**Verdict: FAIL Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (gate PASS `2026-12-10T16:55:48Z`) Soft≠Live · **VAL code-backed AC:** **partial** — debt writer kinds vs §4 DDL; AC-LPOST-04a matrix thinly tested.

**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **2** · Low **3** · Info **1**

### Gaps (product · Med+)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-WRITER-01 | Med | `writeDebtJournalPayload` emits `debt_event.kind` **`open`** / **`sanction`** (and ad-hoc kinds) — violates `debt_event.kind` CHECK in `20261210161530_lpost01_empty_ledger_tables.sql` L99–113 · Live PG insert would fail | Align kinds with REQ §4 / LPOST-02 mapper (`create`, `sanction_add`, …) + test repay/create |
| F-COV-01 | Med | AC-LPOST-04a claims t02–t06 covered; **7** tests omit payment/`daily_payout`, `activity_payout`, `debt_repay`, advance issue/settle posting paths | Add soft unit cases per §3 row or narrow gate AC claims |

### Gaps (doc / residual · Low)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog `STORY-SCR-CAPY-LPOST-04-*.md` Status **Todo**, AC `[ ]`, stale §Verified (append→legacy line refs) | TASKED backlog sync or P5 WAIVE |
| F-DOC-02 | Low | Pipeline story §Verified current state still describes pre-LPOST-04 `append*` behavior L25 | SSOT text fix (t10-class) |
| F-TEST-01 | Low | t01 AC-04c checks writer file only, not `PostgresJournalStore.js` legacy constant | Extend scan or document residual list/upsert OOS |

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | `upsertNormalized*` / `list*Payloads` still hit legacy journal tables — remigrate/import residual | OOS action write · blocks LPOST-06 until retired |
| F-GATE-01 | Low | Gate PASS on disk vs VAL **FAIL** on Med gaps | OP P5 disposition |

## Regressions

- **None observed** on legacy JNORM list/upsert paths — `append*` rerouted without deleting `upsertNormalized*`.
- **Risk:** debt writer direct `insertDebtEvent` bypasses LPOST-02 kind mapping for non-repay events (new vs migrate path divergence).

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-LPOST-04 | Todo · await P2 | **P3 Done** `2026-12-10T16:55:48Z` confirmed · **P4 this file FAIL** · await **OP P5** |
| GATE | OPEN | Disk **PASS** · VAL **partial** |
| t01–t08 | Todo | **P3 Done** on disk · **P4 gaps** t05/t07 + coverage |

## Disposition readiness

- OPEN invent product Med+ = **2** → **FAIL** Soft≠Live
- Low OPEN: F-DOC-01/02 · F-TEST-01 · F-GATE-01
- **Next (VAL does not advance phase):** OP **P5** gap disposition LPOST-04 Soft≠Live