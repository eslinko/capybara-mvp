# P4 Audit — STORY-SCR-CAPY-LPOST-15 (`repay-settled-amount-kind-roundtrip`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-21
- **UTC run:** 2026-12-21T10:55:00Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · RO · **≠ mark story lifecycle DONE** · **≠ invent LPOST Pass / REQ-17 Accept / Live Pass**
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`
- **Pkg tip:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip` (active)
- **Gate (post-P3):** **PASS** Soft≠Live (unit) · `2026-12-21T10:48:58Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261221-1048-capy-lpost-15-p3.md`
- **Blocks pointer only:** MHARD-15 local mock debt revalidate — **not** executed in this audit

## Scope

`repay-settled` write path sets `debt_event.amount_raw` aligned with `posting.debt_repay`; read path maps DDL `kind=repay` → journal `type: repay-settled`; `projectDebtRemainder` fail-closed unchanged; LPOST-02 lone orphan gate L851–873 unchanged; tip no flip LPOST-02/04/08/14; MHARD-12/13 Status unchanged; **≠** MHARD-15 work in this story.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "LPOST-15"
# 6 passing @ 2026-12-21T10:55:00Z

python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
# ok 7 paths pkg-000213 @ 2026-12-21T10:55:00Z
```

## Disk vs backlog (contradictions)

| Artifact | Backlog / scaffold claim | VAL on disk (post-P3) |
|----------|-------------------------|------------------------|
| `section4JournalRead.js` | «kind `repay` отсутствует» · fallback type `repay` | **Present** explicit `repay: 'repay-settled'` L18 |
| `ledgerJsonMigratePlan.js` | «`amountPart` только из `json.amounts?.amount`» | **Present** L739–742 `amounts?.amount ?? amount` |
| Validation Gate | «Product code Absent in materialize» L82–86 | **≠** P3 product in core + **6** unit tests |
| Package INDEX footer | «LPOST-15 Todo · pkg Absent» L27 `INDEX.md` | **pkg-000213** active · P3 Done |
| AC-L15-03 Scope | Postgres roundtrip via `listDebtPayloads` | Unit uses **manual** `debtEventRowToJournalPayload` + `projectDebtRemainder` · **≠** `PostgresJournalStore` in test file |

## Facts (code vs AC verbatim)

| AC | Evidence | P4 VAL |
|----|----------|--------|
| AC-L15-01 | `buildLedgerMigratePlan` top-level `amount` → `repay` row `amount_raw` + `debt_repay` posting (`lpost15-…-soft.test.js` L41–63) · `writeDebtJournalPayload` spy `MemoryLedgerMigrateStore` L109–139 `posting_id` ok | **Pass** Soft≠Live |
| AC-L15-02 | `section4JournalRead.js` L18 `repay: 'repay-settled'` · test L25–38 `type` + `amounts.amount` | **Pass** |
| AC-L15-03 | `projectDebtRemainder` 100M−30M=70M L86–107 · no `EDEBT_CORRUPT` | **Partial** — remainder **Pass** · **≠** `listDebtPayloads` chain (Scope) |
| AC-L15-04 | nested `amounts.amount` plan L65–84 | **Pass** |
| AC-L15-05 | grep orphan text L142–147 · `buildLedgerMigratePlan` lone day fail L871–872 | **Pass** |
| tip no flip | LPOST-02/04/14 INDEX statuses unchanged · no patch to orphan gate body | **Pass** (spot) |
| `projectDebtRemainder` fail-closed | `debtProjection.js` L37–40 integer string · L98–103 only `repay-settled`; else corrupt L102–103 · **unchanged** in diff scope | **Pass** |
| MHARD-12/13 | backlog Meta **BLOCKED** / product BLOCKED E24 — no edits in LPOST-15 pkg | **Pass** lock |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS** Soft≠Live (unit-backed AC) · **≠** LPOST Accept · **≠** REQ-17 Accept · **≠** Live Pass · **≠** lifecycle DONE

**Product AC/DoD (VAL code-backed):** **yes** (`6` LPOST-15 tests · all AC rows covered with F-COV-01 caveat on AC-L15-03 chain)  
**Gate on disk:** **PASS** (unit) — aligned with P4 VAL

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (Low / coverage / doc)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog **Verified current state** + Problem still describe **pre-P3** mapper (`repay` fallback `type: repay`) and `amountPart` without top-level `amount` | P5 backlog SSOT sync to L18 · L739–742 |
| F-DOC-02 | Low | Backlog **Validation Gate** L82–86 unchecked · «Product code Absent» · pipeline story same L84–89 | P5 gate section sync post-P3/P4 |
| F-DOC-03 | Low | `capybara-ledger-postings-and-documents/INDEX.md` footer L27 still «LPOST-15 Todo · pkg Absent» | P5 INDEX footer sync |
| F-COV-01 | Low | **AC-L15-03** / Scope «persist → `listDebtPayloads` → `projectDebtRemainder`» — tests **omit** `PostgresJournalStore.listDebtPayloads` (L298–341 uses same mapper; **≠** exercised) | P5 waive Soft≠Live or extend unit/integration with store shim |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Writer AC-L15-01 uses `MemoryLedgerMigrateStore` insert spy · **≠** live Postgres insert | Document Soft≠Live unit contour (gate already notes) |
| F-INFO-02 | Info | Gate AC-L15-03 row says «roundtrip» without `listDebtPayloads` caveat | P5 gate evidence column precision |

## Task / gate alignment

| Artifact | Bullrun P3 | P4 VAL |
|----------|------------|--------|
| t01 write amount | P3 CLOSED | **confirmed** AC-L15-01 plan + writer |
| t02 plan fallback | P3 CLOSED | **confirmed** L739–742 + orphan lock |
| t03 read map | P3 CLOSED | **confirmed** AC-L15-02 · L18 |
| t04 roundtrip unit | P3 CLOSED | **confirmed** partial **F-COV-01** |
| t05 migrate regression | P3 CLOSED | **confirmed** AC-L15-04 |
| t06 arch | P3 CLOSED | arch `17/05` sibling Present |
| t07 gate | P3 CLOSED | gate **PASS** on disk · P4 **confirmed** |
| Pipeline Meta | await P4 | **P4 PASS** · await **P5** doc / **P8** |

## Bullrun (`capybara/docs/tasks/bullrun-launch-index.md` — актуализация для отчёта)

| Key | Status (post-P4 VAL) | Notes |
|-----|----------------------|-------|
| STORY-SCR-CAPY-LPOST-15 | P4 **PASS** Soft≠Live `10:55:00Z` | [audit](./capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md) · **6** grep · feeds MHARD-15 · ≠ DONE |
| GATE | **PASS** (unit) | on disk · F-INFO-02 optional |
| t01–t07 | P4 **confirmed** | repay roundtrip product |
| pkg-000213 | active | P3 `10:48:58Z` · verify **7** paths |
| EPIC-SCR-CAPY-LPOST row 15 | await P4 → **P4 PASS** | per epic table sync OP |

**Suggested §Now:** P4 VAL PASS · doc gaps F-DOC-* · await **P5** or **P8** · ≠ LPOST Pass · MHARD-15 queued after execute

## Next (label only)

**P5** (doc/coverage disposition) **or** **P8** (lifecycle) — **do not execute** from VAL.