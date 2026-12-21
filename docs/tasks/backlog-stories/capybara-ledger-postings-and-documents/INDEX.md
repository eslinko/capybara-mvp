# Package INDEX — capybara-ledger-postings-and-documents

**Parent REQ:** [`../../../requirements/17-ledger-postings-and-documents.md`](../../../requirements/17-ledger-postings-and-documents.md)
**Architecture:** [`../../../architecture/17-ledger-postings-and-documents/00-overview.md`](../../../architecture/17-ledger-postings-and-documents/00-overview.md)
**Interview:** [`../../../analysis/zeya888.target-tech-arch-interview-17-ledger-postings-and-documents-2026-12-10.md`](../../../analysis/zeya888.target-tech-arch-interview-17-ledger-postings-and-documents-2026-12-10.md)
**Materialized:** `2026-12-10T15:40:12Z`
**View name:** `v_child_ledger_columns` — имя сохраняется, тело читает `posting` (оператор `2026-12-10`)

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| LPOST-01 | Пустые таблицы проводок и документов | 🟢 Done · P3 `2026-12-10T16:15:59Z` · P4 PASS · P6 t05 SSOT `2026-12-10T16:19:36Z` | — |
| LPOST-02 | Правила разбора JSON в строки | 🟢 Done P3+P6 `2026-12-10` | P4 audit follow-up closed |
| LPOST-03 | Сухой прогон и запись переноса | 🟢 Done · P6 audit follow-up `2026-12-10` | LPOST-01, LPOST-02 |
| LPOST-04 | Действия пишут проводку и документы | 🟢 Done Soft≠Live | LPOST-01 |
| LPOST-05 | `v_child_ledger_columns` читает проводки | 🟢 Done · P6 SSOT Soft≠Live | LPOST-01 |
| LPOST-06 | Удаление трёх журналов отдельной командой | 🔵 Todo | LPOST-03, LPOST-04, LPOST-05 |
| LPOST-07 | Запись только в новые таблицы | 🟡 P6 audit follow-up Done `2026-12-11` · gate PASS · §Verified sync | LPOST-01, LPOST-04 · [pipeline](../../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-07-writes-new-tables-only/) |
| LPOST-08 | Чтение только из новых таблиц | 🟡 P6 gap Done `2026-12-11T11:17:15Z` · LPOST-08 **5** grep · await P7 reaudit · F-REG-01→LPOST-10 | LPOST-01, LPOST-04 · [run-summary](../../tasks/run-reports/run-summary-20261211-1117-capy-lpost-08-audit-followup.md) |
| LPOST-09 | Разбор дневной строки и списка дат | 🟢 P6 gap Done `2026-12-11T11:27:18Z` · pkg-000154 · gate PASS · LPOST-09 **5** grep | LPOST-02 Done · [p5 decision](../../run-reports/p5-lpost09-gap-decision-20261211.md) · await P7 Soft≠Live |
| LPOST-10 | Массовый inject journalStore в unit suite | 🔵 Todo · backlog draft · **F-REG-01** LPOST-08 P5 WAIVED | LPOST-07/08 · [story](STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md) · suite **145** fail residual |
| LPOST-11 | Имя ребёнка со стороны перевода | 🟢 P6 gap Done `2026-12-11T12:35:30Z` · gate PASS · LPOST-11 **7** grep | LPOST-02 Done · [run-summary](../../run-reports/run-summary-20261211-1235-capy-lpost-11-audit-followup.md) · await **P7** Soft≠Live |
| LPOST-12 | Чтение всех страниц payload | 🟢 P6 gap Done `2026-12-11T13:37:02Z` · gate PASS · LPOST-12 **2** grep | LPOST-03 Done · [run-summary](../../run-reports/run-summary-20261211-1337-capy-lpost-12-audit-followup.md) · await **P7** Soft≠Live |
| LPOST-13 | План переноса только из файлов | 🟢 P6 gap Done `2026-12-11T13:45:52Z` · gate PASS · P4 PASS Soft≠Live | LPOST-03 Done · OPEN TASKED **0** · WAIVED F-DOC-03 · F-INFO-01 · await **P7** reaudit |
| LPOST-14 | Daily payout persist plan | 🟡 PASS Soft≠Live (unit) · pkg-000208 · P6 gap closed `2026-12-19T15:16:06Z` · **≠** DONE | LPOST-02 · LPOST-04 · [STORY](STORY-SCR-CAPY-LPOST-14-daily-payout-persist-plan.md) · feeds MHARD-14 |
| LPOST-15 | repay-settled amount and kind roundtrip | 🟢 Product Done Soft≠Live · P6/P7 gap closed · gate **7** unit · **pkg-000213** · OPEN **0** · **≠** DONE | LPOST-02 · LPOST-04 · LPOST-08 · [STORY](STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md) · [pipeline](../../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip/) · feeds MHARD-15 |

**Порядок:** `01 ∥ 02` → `03 ∥ 04` → `05` → `06`. `LPOST-12` — Done pipeline wave · P8 commits on disk. Backlog story files retained. `LPOST-13` — P1 materialized t01–t05 `2026-12-11T13:39:42Z`. Persist follow-on Soft≠Live `2026-12-19T14:59:03Z`: **LPOST-14** PASS unit · pkg-000208 · tip no flip · §Now stays REQ-08 ACL. Repay-settled follow-on Soft≠Live `2026-12-21T10:38:51Z`: **LPOST-15** Product Done · P6 gap closed · **pkg-000213** · gate PASS unit · **≠** DONE · Nested tech [`../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md) · tip no flip · §Now stays REQ-08 ACL.
