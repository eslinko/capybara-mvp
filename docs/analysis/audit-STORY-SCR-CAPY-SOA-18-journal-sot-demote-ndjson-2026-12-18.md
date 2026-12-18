# P4 Audit — STORY-SCR-CAPY-SOA-18 (`journal-sot-demote-ndjson`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-18
- **UTC run:** 2026-12-18T10:20:37Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-21 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson/STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson.md`
- **AC:** REQ-21 AC-H03 · AC-H08 · AC-H09 · arch DP-1/9 H3 · **U-ndjson-readers**
- **Pkg tip:** `pkg-000183-20261218-capy-soa-18-journal-sot-demote-ndjson` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson.md` — **PASS** · `2026-12-18T10:20:37Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261218-1019-capy-soa-18-journal-sot-demote-ndjson.md`
- Soft≠Live: Live Pass / REQ-21 Accept / story lifecycle DONE ≠ invent

## Scope

Single durable SoT = `journalStore` / REQ-17 for in-scope sweep/charge typed ledger · demote `appendTypedLedgerEntry` NDJSON file path · inventory **U-ndjson-readers** · Soft verify AC-H03/H09.

## Commands (VAL)

```bash
cd capybara && npx mocha tests/unit/soa18-journal-sot-demote-ndjson-soft.test.js --config tests/.mocharc.json
# 6 passing @ 2026-12-18T10:20:37Z

cd capybara && npm test -- --grep "SOA-18"  # 6 passing
cd capybara && npm test -- --grep "SOA-08"  # 8 passing
cd capybara && npm test -- --grep "SOA-17"  # 6 passing
cd capybara && npm test -- --grep "SOA-04"  # 7 passing
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H03 demote typed ledger NDJSON | `appendTypedLedgerEntries` L246–299 journalStore only · `throwJournalStoreRequired` when Absent · grep **Absent** `appendFile` in entries body · test L54–65 | Pass Soft≠Live |
| AC-H03 sweep/charge durable path | `sweepOrchestratorService.js` L303–323 · `poolChargeOrchestratorService.js` L409–418 `assertJournalStoreForDurableMoneyWrite` before `appendTypedLedgerEntry` · test L41–52 | Pass Soft≠Live |
| H3 contract markers | `soaJournalDurableWrite.js` L11 · `ndjsonLogReader.js` L15 `RUNTIME_NDJSON_NOT_SOT` · `RUNTIME_LEDGER_WRITES_REQUIRE_JOURNAL_STORE` L303 · test L35–39 | Pass Soft≠Live |
| t01 U-ndjson-readers | `ndjson-reader-inventory-soft.md` on disk · runtime readers store-backed / archive | Pass Soft≠Live |
| t03 compose fail-closed | `composeSharedSoaServices.js` L78–82 `FailClosedJournalStore` when unset | Pass Soft≠Live |
| Behavioral smoke | test L76–87 `appendTypedLedgerEntry` → `MemoryJournalStore` | Pass Soft≠Live |
| AC-H09 honesty locks | test L89–92 | Pass Soft≠Live |
| SOA-08 / SOA-17 regression | **8** / **6** pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-18T10:20:37Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**6** cases in `soa18-…-soft.test.js`).

**REQ-21 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Stale JSDoc on `appendTypedLedgerEntries` still mentions `appendFile` (L221–224) while runtime path is journalStore-only | Align JSDoc to SOA-18 H3 or P5 waive |
| F-COV-01 | Low | No orch-level integration test for `_writeSweepJournal` / `_writeChargeJournal` (helper + writer smoke only) | Extend soft suite or P5 waive |
| F-ARCH-01 | Low | `appendDailyPaymentsLog` separate path not in sweep/charge scope; full H3 bank-core demotion OOS per story | Track SOA-19+ or waive residual |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 NDJSON reader inventory | Done | **confirmed** `ndjson-reader-inventory-soft.md` |
| t02 demote appendTypedLedgerEntry | Done | **confirmed** sweep/charge + writer body |
| t03 durable journalStore | Done | **confirmed** `soaJournalDurableWrite.js` + compose |
| t04 soft verify | Done | **confirmed** **6** grep · **F-COV-01** partial |
| t05 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка HYGN/SOA-18 · chronology P4 · таблица §SOA-18 story/gate/t01–t05.