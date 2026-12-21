# Package INDEX — capybara-debt

**Epic:** [EPIC-SCR-CAPY-DEBT.md](EPIC-SCR-CAPY-DEBT.md)
**Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md)
**Architecture:** [`../../architecture/01-child-debt-accounting/00-overview.md`](../../architecture/01-child-debt-accounting/00-overview.md)

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| DEBT-01 | Journal + remainder projection | 🟢 Done | — |
| DEBT-02 | Limits config + overdue (Tallinn) | 🟢 Done | DEBT-01 |
| DEBT-03 | CLI action 6 + ledger ops | 🟢 Done | DEBT-01, DEBT-02 |
| DEBT-04 | Repay + intent + reconcile | 🟢 Done | DEBT-01, DEBT-03 |
| DEBT-05 | Sanctions + closure resolve | 🟢 Done | DEBT-01, DEBT-03 |
| DEBT-06 | Tests + USER-MANUAL / docs | 🟢 Done | DEBT-01…05 |
| DEBT-07 | Human decimal amounts (token raw) | 🟢 Done | DEBT-01…06 |
| DEBT-08 | Programmatic debt status (summary/show JSON) | 🟢 Done | DEBT-01…07 |
| DEBT-09 | Human-readable debt summary (stderr table) | 🟢 Done | DEBT-01…08 |
| DEBT-10 | fine event_id on fine() / debt.show card | 🟢 Product Done Soft≠Live (unit) · P6 r2 gap OPEN **0** `2026-12-21T13:31:56Z` · **pkg-000220** · gate PASS (unit) · **4** mocha · ≠ lifecycle DONE | DEBT-05 Done |

**Порядок:** 01 → 02 → 03 → (04 ∥ 05) → 06 → 07 → 08 → 09 · follow-on `10` Soft≠Live.

**Gap current-code materialize Soft≠Live `2026-12-21T12:53:00Z`:** DEBT-10 Draft · source [`../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md) · REQ journal not written.

**Deepened Soft≠Live `2026-12-21T12:55:25Z`:** DEBT-10 Technical solution + expanded T Present · P3 wire Present (unit) · gap waves closed · **≠** lifecycle DONE.

**Journal**
- E35 fail `no fineId in host payload after E34` · dummy UUID нет · SQL harvest запрещён

**Residual:** REQ-01 Draft · Live Pass Absent · cancel_fine key map → SOA-22 (SOA-22 Product Done Soft≠Live)
