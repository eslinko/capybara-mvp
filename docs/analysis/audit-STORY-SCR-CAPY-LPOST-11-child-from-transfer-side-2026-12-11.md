# P4 Audit — STORY-SCR-CAPY-LPOST-11 (`child-from-transfer-side`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-11
- **UTC run:** 2026-12-11 (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-11-child-from-transfer-side/STORY-SCR-CAPY-LPOST-11-child-from-transfer-side.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-11-child-from-transfer-side.md`
- **AC:** AC-LPOST-11a–f · REQ-17 §6, §7.1 · `03-migration-cli.md`
- **Pkg tip:** `pkg-000155-20261211-capy-lpost-11-child-from-transfer-side` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-11-child-from-transfer-side.md` — PASS Soft≠Live · `2026-12-11T12:31:33Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261211-1231-capy-lpost-11-child-from-transfer-side.md`
- Soft≠Live: Live `migrate-ledger-from-json` dry-run/apply ≠ invent Pass · REQ-17 Done ≠ invent · ndjson/payload rewrite ≠ claimed

## Scope

`ledgerJsonMigratePlan.js`: `resolveChildName` по стороне перевода (`to` payment/payout · `from` charge/sweep); ключ payment+`txHash`/`tx_hash`; merge payload+file; trial sweep skip. OOS: CLI live dry-run · правка 3 payload rows на диске · `--apply`/`--drop-old`.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-11
# 6 passing @ P4 VAL

cd capybara && npm test -- --grep LPOST-02
# 13 passing @ P4 VAL
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-11a transfer-side child | `resolveChildName` L78–97 · `childNameFromTransferSideAddress` L69–76 skips trial | Pass Soft≠Live |
| AC-LPOST-11a payment/payout → `to` | L89–90 | Pass |
| AC-LPOST-11a charge/sweep → `from` | L91–92 · sweep posting L477–500 uses `childName` | Pass code · **F-COV-01** (no non-trial sweep grep) |
| AC-LPOST-11a unknown address stop | `assertKnownTransferEndpoints` L273–284 · test unknown `to` | Pass |
| AC-LPOST-11b payload payment merge | `mergeLedgerEventsByKey` L248–262 · `computeEventKey` L227–231 · test b | Pass Soft≠Live |
| AC-LPOST-11b no `payment txHash without child` when `to` maps | `childName` before `eventPaymentTxKey` | Pass on test shape |
| AC-LPOST-11c payout parent→child | test payout · `LEDGER_FAMILY_SSOT` membership ids | Pass |
| AC-LPOST-11c charge child→parent | test charge | Pass |
| AC-LPOST-11d trial sweep skip | `transferTouchesTrial` before sweep · test trial both sides | Pass |
| AC-LPOST-11e `tx_hash` alias payment | `paymentTxHash` L100–103 · posting L565 · test with `wallet`+`tx_hash` | Pass narrow · key merge with **only** `tx_hash` untested in grep |
| AC-LPOST-11f unit tests | `lpost11-child-from-transfer-side-soft.test.js` **6** pass | Pass Soft≠Live |
| LPOST-02 mapper regress | **13** pass | Pass Soft≠Live |
| Pipeline §Verified pre-P3 text | epic L25–36 vs post-P3 code | **F-DOC-01** Low |
| Live CLI dry-run unblock | backlog claims stop before P3 · **not** re-run VAL | **F-INFO-01** Info residual |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-11T12:31:33Z`) Soft≠Live · **VAL code-backed AC:** **yes** (mapper + **6** grep tests + LPOST-02 **13**).

**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **2** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Нет grep-теста **non-trial** `sweep`/`charge` только с адресами (AC-11a sweep ветка) | Расширить `lpost11-…-soft.test.js` или OP P5 waive |
| F-DOC-01 | Low | Epic §Verified still describes pre-P3 `resolveChildName` / `payment txHash without child` | SSOT sync (P6 doc task / P8) |
| F-COV-02 | Low | AC-11e test uses `wallet` — не проверяет merge **key** при только `tx_hash` на payload payment | Optional t05b · waive |

### Regressions

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full-suite / CLI dry-run не в scope grep AC-11f | OP live dry-run residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 child-from-money-side | Done | **confirmed** |
| t02 payment-key | Done | **confirmed** |
| t03 payout-and-charge | Done | **confirmed** · **F-COV-01** sweep |
| t04 trial-sweep-skip | Done | **confirmed** |
| t05 tx-hash-alias | Done | **confirmed** · **F-COV-02** narrow |
| t06 mapper-side-tests | Done | **confirmed** 6 pass |
| t07 gate verification | Done PASS | **confirmed** |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-11 · chronology P4 · таблица story/t01–t07.