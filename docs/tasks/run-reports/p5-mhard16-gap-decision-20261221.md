# P5 Decision log — STORY-SCR-CAPY-MHARD-16 Soft≠Live (wave `2026-12-21`)

- **Utc APPLY:** `2026-12-21T13:56:40Z`
- **$auditReport:** `capybara/docs/analysis/capybara-mhard-16-local-mock-matrix-args-closure-coverage-p4-audit.md`
- **Ephemeral plan:** `.cursor/plans/p5_capy_mhard16_gap_20261221T135539Z.plan.md`
- **activation:** `run_mode=capymhard16_dec21_p5_gap`
- **Tip pkg:** `pkg-000223-20261221-capy-mhard-16-local-mock-matrix-args-closure-coverage` · `capybara-active-package.current.yaml` **не** менять
- **Gap pkg:** `pkg-000224-20261221-capy-mhard-16-p5-gap.yaml` · `activation: none`
- **Lock:** Soft≠Live · §Now REQ-08 · MHARD-12/13 **BLOCKED** · **≠** lifecycle DONE · **≠** P6 in this APPLY fence

## P5 Decision log (auto)

| Gap | Sev | Disposition | Reason | Follow_up | Action taken |
|-----|-----|-------------|--------|-----------|--------------|
| F-DOC-02 | Low | **TASKED** | backlog Verified pre-P3 | none | scaffold **t06** · `$planFile` safe-override |
| F-DOC-03 | Low | **TASKED** | pipeline Verified stale | none | scaffold **t07** |
| F-DOC-04 | Low | **TASKED** | Technical solution evidence Absent | none | scaffold **t08** |
| F-INFO-01 | Info | **WAIVED** | reason=info-nonblocking | none | AC allows E41 skip |
| F-INFO-02 | Info | **WAIVED** | reason=out-of-DoD | none | E35 contour outside AC |

### Counts

| CLOSED | TASKED | WAIVED | new_story |
|--------|--------|--------|-----------|
| **0** | **3 tasks** (3 gap IDs) | **2** | **0** |

**OPEN TASKED gaps:** **none** — P6 closed `2026-12-21T13:58:24Z` · [run-summary](run-summary-20261221-1358-capy-mhard-16-p6-gap.md)

## gap | severity | disposition | reason | follow_up | task/story path | files

| gap | severity | disposition | reason | follow_up | task/story path | files (P6) |
|-----|----------|-------------|--------|-----------|-----------------|------------|
| F-DOC-02 | Low | TASKED | backlog Verified stale | none | …/t06-backlog-verified-ssot-sync/ | backlog STORY L31–40 |
| F-DOC-03 | Low | TASKED | pipeline Verified stale | none | …/t07-pipeline-verified-ssot-sync/ | pipeline STORY L33–42 |
| F-DOC-04 | Low | TASKED | Technical solution stale | none | …/t08-pipeline-technical-solution-evidence-sync/ | pipeline Technical solution |
| F-INFO-01 | Info | WAIVED | info-nonblocking | none | n/a | — |
| F-INFO-02 | Info | WAIVED | out-of-DoD | none | n/a | evidence contour residual |