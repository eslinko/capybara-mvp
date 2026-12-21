# P5 Decision log — STORY-SCR-CAPY-MHARD-15 Soft≠Live (wave `2026-12-21`)

- **Utc APPLY:** `2026-12-21T11:11:35Z`
- **$auditReport:** `capybara/docs/analysis/capybara-mhard-15-local-mock-debt-repay-journal-revalidate-p4-audit.md`
- **Ephemeral plan:** `.cursor/plans/p5_capy_mhard15_gap_20261221T111003Z.plan.md`
- **activation:** `run_mode=capymhard15_dec21_p5_gap`
- **Tip pkg:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate` · `capybara-active-package.current.yaml` **не** менять
- **Gap pkg:** `pkg-000216-20261221-capy-mhard-15-p5-gap.yaml` · `activation: none`
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-15 Accept · MHARD-12/13 **BLOCKED** unchanged · **≠** P6 fix this APPLY fence · no Bearer **values** in logs/evidence

## P5 Decision log (auto)

| Gap | Sev | Disposition | Reason | Follow_up | Action taken |
|-----|-----|-------------|--------|-----------|--------------|
| F-DOC-01 | Low | **TASKED** | backlog Verified stale vs P3/LPOST-15 | none | scaffold **t07** · `$planFile` safe-override |
| F-DOC-02 | Low | **TASKED** | backlog Meta/gate desync | none | scaffold **t07** |
| F-DOC-03 | Low | **TASKED** | dashboard epic row L200 Todo | none | scaffold **t07** |
| F-SCOPE-01 | Low | **TASKED** | E32–E40 skip honesty; fixable in-story | none | scaffold **t08** |
| F-REG-01 | Low | **TASKED** | MHARD-12 execute-evidence dirty (MHARD-14 leftover) | none | scaffold **t09** |
| F-EVID-01 | Low | **TASKED** | evidence Bearer lexicon vs VAL lock | none | scaffold **t09** |
| F-INFO-01 | Info | **WAIVED** | reason=info-nonblocking | none | matrix E10/E11 satisfies AC-H15-02 |

### Counts

| CLOSED | TASKED | WAIVED | new_story |
|--------|--------|--------|-----------|
| **0** | **3 tasks** (6 gap IDs) | **1** (F-INFO-01) | **0** |

**OPEN TASKED gaps:** **none** — P6 closed `2026-12-21T11:14:31Z` · [run-summary](run-summary-20261221-1114-capy-mhard-15-p6-gap.md)

## Handoff

| Lens | Status |
|------|--------|
| **Product AC/DoD (P4 VAL evidence-backed)** | **yes** — gate PASS local · no EDEBT_CORRUPT repay residual |
| **OPEN gap-list (post-P6)** | **empty** — all TASKED closed · F-INFO-01 WAIVED |
| **Story lifecycle DONE** | **not asserted** — await P6 gap + OP P8 |

## gap | severity | disposition | reason | follow_up | task/story path | files

| gap | severity | disposition | reason | follow_up | task/story path | files (P6) |
|-----|----------|-------------|--------|-----------|-----------------|------------|
| F-DOC-01 | Low | TASKED | backlog Verified stale | none | …/t07-backlog-dashboard-ssot-sync/ | backlog STORY L37–46 |
| F-DOC-02 | Low | TASKED | Meta/gate desync | none | …/t07-backlog-dashboard-ssot-sync/ | backlog Meta · Validation Gate |
| F-DOC-03 | Low | TASKED | dashboard L200 | none | …/t07-backlog-dashboard-ssot-sync/ | dashboard · epic row |
| F-SCOPE-01 | Low | TASKED | E35/E37/E40 skip | none | …/t08-matrix-e32-e40-preconditions/ | mhard15 script · matrix · evidence |
| F-REG-01 | Low | TASKED | execute-evidence dirty | none | …/t09-evidence-hygiene-auth-wording/ | mhard12 execute-evidence |
| F-EVID-01 | Low | TASKED | Bearer wording | none | …/t09-evidence-hygiene-auth-wording/ | mhard15 evidence |
| F-INFO-01 | Info | WAIVED | info-nonblocking | none | n/a | — |