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

**Порядок:** 01 → 02 → 03 → (04 ∥ 05) → 06 → 07 → 08 → 09.
