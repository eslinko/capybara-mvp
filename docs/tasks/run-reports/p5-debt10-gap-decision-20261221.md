# P5 gap decision log — STORY-SCR-CAPY-DEBT-10

- **UTC scaffold:** `2026-12-21T13:23:17Z`
- **Audit:** [`capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md`](../analysis/capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md)
- **Plan:** [`.cursor/plans/p5_capy_debt10_gap_20261221T132210Z.plan.md`](../../.cursor/plans/p5_capy_debt10_gap_20261221T132210Z.plan.md)
- **Gap pkg:** `pkg-000221-20261221-capy-debt-10-p5-gap.yaml` · `activation: none`
- **Active tip (unchanged):** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show`
- **run_mode:** `capydebt10_dec21_p5_gap`

## Handoff (two truths)

| Lens | Status |
|------|--------|
| Product AC/DoD (P4 VAL) | **yes** — 4 DEBT-10 mocha · gate PASS (unit) |
| OPEN gap-list (post-P6) | **0** (F-DOC-* · F-COV-01 closed `2026-12-21T13:25:18Z`; F-INFO-01 WAIVED) |
| Lifecycle DONE / REQ-01 Accept / Live Pass | **no** |

## gap | severity | disposition | reason | follow_up | task path | files

| gap | severity | disposition | reason | follow_up | task path | files |
|-----|----------|-------------|--------|-----------|-----------|-------|
| F-DOC-02 | Low | TASKED | backlog Verified stale post-P3 | none | `…/task-scr-capybara-t05-backlog-pipeline-ssot-sync/` | backlog L28–38 |
| F-DOC-03 | Low | TASKED | pipeline Verified stale | none | same t05 | pipeline Verified L30–40 |
| F-COV-01 | Low | TASKED | t03 partial vs `harvestFineId` | none | `…/task-scr-capybara-t06-harvest-fine-id-contract-verify/` | `mhard12-matrix-e2e.js` L221–233 · `debt10-*` test |
| F-INFO-01 | Info | WAIVED | reason=out-of-DoD | none | n/a | E35 → MHARD-16 |
| F-DOC-04 | Info | TASKED | `activeFines` naming SSOT | none | same t05 | backlog T / solution L57 |

## P5 Decision log (auto)

| Gap | Sev | Disposition | Reason | Follow_up | Action taken |
|-----|-----|-------------|--------|-----------|----------------|
| F-DOC-02 | Low | TASKED | persistent backlog Verified | none | Scaffold **t05** `2026-12-21T13:23:17Z` |
| F-DOC-03 | Low | TASKED | pipeline Verified stale | none | Scaffold **t05** |
| F-COV-01 | Low | TASKED | harvestFineId unit depth | none | Scaffold **t06** |
| F-INFO-01 | Info | WAIVED | reason=out-of-DoD | none | No task; MHARD-16 E35 |
| F-DOC-04 | Info | TASKED | naming `activeFines` | none | Scaffold **t05** |