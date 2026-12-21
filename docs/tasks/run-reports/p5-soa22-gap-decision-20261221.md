# P5 gap decision log — STORY-SCR-CAPY-SOA-22

- **UTC scaffold:** `2026-12-21T13:08:19Z`
- **Audit:** [`capybara-soa-22-fromenv-debt-sanction-fine-operation-keys-p4-audit.md`](../analysis/capybara-soa-22-fromenv-debt-sanction-fine-operation-keys-p4-audit.md)
- **Plan:** [`.cursor/plans/p5_capy_soa22_gap_20261221T130717Z.plan.md`](../../.cursor/plans/p5_capy_soa22_gap_20261221T130717Z.plan.md)
- **Gap pkg:** `pkg-000219-20261221-capy-soa-22-p5-gap.yaml` · `activation: none`
- **Active tip (unchanged):** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys`
- **run_mode:** `capysoa22_dec21_p5_gap`

## Handoff (two truths)

| Lens | Status |
|------|--------|
| Product AC/DoD (P4 VAL) | **yes** — 9 SOA-22 mocha · gate PASS (unit) |
| OPEN gap-list (post-P6) | **0** (F-DOC-* · F-COV-01 closed `2026-12-21T13:10:09Z`; F-INFO-01 WAIVED) |
| Lifecycle DONE / REQ-21 Accept | **no** |

## gap | severity | disposition | reason | follow_up | task path | files

| gap | severity | disposition | reason | follow_up | task path | files |
|-----|----------|-------------|--------|-----------|-----------|-------|
| F-DOC-01 | Low | TASKED | backlog Meta Draft/wire Absent vs P3 | none | `…/task-scr-capybara-t06-backlog-pipeline-ssot-sync/` | backlog Meta L6 |
| F-DOC-02 | Low | TASKED | backlog Verified + Validation Gate stale | none | same t06 | backlog L31–42 · L79–83 |
| F-DOC-03 | Low | TASKED | pipeline Verified stale | none | same t06 | pipeline STORY Verified L33–42 |
| F-COV-01 | Low | TASKED | t04 MHARD-11 spot evidence | none | `…/task-scr-capybara-t07-mhard11-spot-regression-verify/` | `mhard11-*` test · t04 acceptance |
| F-INFO-01 | Info | WAIVED | reason=out-of-DoD | none | n/a | MHARD-16 backlog exists; E36/E37/E40 deferred |

## P5 Decision log (auto)

| Gap | Sev | Disposition | Reason | Follow_up | Action taken |
|-----|-----|-------------|--------|-----------|----------------|
| F-DOC-01 | Low | TASKED | persistent backlog Meta SSOT | none | Scaffold **t06** `2026-12-21T13:08:19Z` |
| F-DOC-02 | Low | TASKED | backlog Verified stale | none | Scaffold **t06** |
| F-DOC-03 | Low | TASKED | pipeline Verified stale | none | Scaffold **t06** |
| F-COV-01 | Low | TASKED | t04 coverage gap | none | Scaffold **t07** |
| F-INFO-01 | Info | WAIVED | reason=out-of-DoD | none | No duplicate MHARD-16 story |