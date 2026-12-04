# Package INDEX — capybara-advance

**Epic:** [EPIC-SCR-CAPY-ADV.md](EPIC-SCR-CAPY-ADV.md)  
**Parent REQ:** [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md)  
**Architecture:** [`../../architecture/02-activity-payout-advance/00-overview.md`](../../architecture/02-activity-payout-advance/00-overview.md)

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| ADV-01 | Journal + remainder projection | 🟢 Done | — |
| ADV-02 | Limits config (fail-closed) | 🟢 Done | ADV-01 |
| ADV-03 | CLI action 7 + issue/forgive/summary/show | 🟢 Done | ADV-01, ADV-02 |
| ADV-04 | Settle-helper + manual settle + intent | 🟢 Done | ADV-01, ADV-03 |
| ADV-05 | Action 4 ADVANCE_ID hook + preflight | 🟢 Done | ADV-04 |
| ADV-06 | Tests + USER-MANUAL / docs | 🟢 Done | ADV-01…05 |

**Порядок:** 01 → 02 → 03 → 04 → 05 → 06.
