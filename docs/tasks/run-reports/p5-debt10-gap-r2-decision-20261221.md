# P5 gap decision log r2 — STORY-SCR-CAPY-DEBT-10

- **UTC scaffold:** `2026-12-21T13:30:17Z`
- **Reaudit:** [`capybara-debt-10-fine-event-id-on-fine-and-show-p7-reaudit-r1.md`](../analysis/capybara-debt-10-fine-event-id-on-fine-and-show-p7-reaudit-r1.md)
- **Plan:** [`.cursor/plans/p5_capy_debt10_gap_r2_20261221T132929Z.plan.md`](../../.cursor/plans/p5_capy_debt10_gap_r2_20261221T132929Z.plan.md)
- **Gap pkg:** `pkg-000222-20261221-capy-debt-10-p5-gap-r2.yaml` · `activation: none`
- **Active tip (unchanged):** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show`
- **run_mode:** `capydebt10_dec21_p5_gap_r2` (replaces dead `capydebt10_dec21_p5_gap` for new work)

## Handoff (two truths)

| Lens | Status |
|------|--------|
| Product AC/DoD (P7) | **yes** — gate PASS (unit) · **4** mocha |
| OPEN gap-list (post-P5 r2 scaffold) | **1** TASKED — **F-DOC-05** · prior mapped **CLOSED/WAIVED** |
| Lifecycle DONE / REQ-01 Accept / Live Pass | **no** |

## gap | severity | disposition | reason | follow_up | task path | files

| gap | severity | disposition | reason | follow_up | task path | files |
|-----|----------|-------------|--------|-----------|-----------|-------|
| F-DOC-02 | Low | CLOSED | P6 t05 | n/a | n/a | backlog Verified |
| F-DOC-03 | Low | CLOSED | P6 t05 | n/a | n/a | pipeline Verified |
| F-DOC-04 | Low | CLOSED | P6 t05 | n/a | n/a | `activeFines` naming |
| F-COV-01 | Low | CLOSED | P6 t06 | n/a | n/a | `harvestFineId` |
| F-INFO-01 | Info | WAIVED | reason=out-of-DoD | none | n/a | E35 → MHARD-16 |
| F-DOC-05 | Low | TASKED | pipeline Technical solution stale | none | `…/task-scr-capybara-t07-pipeline-technical-solution-sync/` | pipeline L48–57 |

## P5 Decision log (auto)

| Gap | Sev | Disposition | Reason | Follow_up | Action taken |
|-----|-----|-------------|--------|-----------|----------------|
| F-DOC-02 | Low | CLOSED | P7 verified | n/a | No r2 task |
| F-DOC-03 | Low | CLOSED | P7 verified | n/a | No r2 task |
| F-DOC-04 | Low | CLOSED | P7 verified | n/a | No r2 task |
| F-COV-01 | Low | CLOSED | P7 verified | n/a | No r2 task |
| F-INFO-01 | Info | WAIVED | reason=out-of-DoD | none | No task |
| F-DOC-05 | Low | TASKED | pipeline SSOT | none | Scaffold **t07** `2026-12-21T13:30:17Z` |