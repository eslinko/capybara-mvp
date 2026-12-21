# P5 Decision log — STORY-SCR-CAPY-LPOST-15 Soft≠Live (wave `2026-12-21`)

- **Utc APPLY:** `2026-12-21T10:53:27Z`
- **$auditReport:** `capybara/docs/analysis/capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md`
- **Ephemeral plan:** `.cursor/plans/p5_capy_lpost15_gap_20261221T105218Z.plan.md`
- **activation:** `run_mode=capylpost15_dec21_p5_gap`
- **Tip pkg:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip` · `capybara-active-package.current.yaml` **не** менять Soft≠Live
- **Gap pkg:** `pkg-000214-20261221-capy-lpost-15-p5-gap.yaml` · `activation: none`
- **Lock:** Soft≠Live · ≠ invent LPOST Pass / REQ-17 Accept / Live Pass · **no** MHARD-15 · **≠** P6 fix this APPLY fence

## P5 Decision log (auto)

| Gap | Sev | Disposition | Reason | Follow_up | Action taken |
|-----|-----|-------------|--------|-----------|--------------|
| F-DOC-01 | Low | **TASKED** | backlog Problem/Verified pre-P3 vs L18/L739–742 | none | scaffold **t08** · `$planFile` safe-override |
| F-DOC-02 | Low | **TASKED** | Validation Gate stale «Product code Absent» | none | scaffold **t08** |
| F-DOC-03 | Low | **TASKED** | INDEX footer L27 Todo/pkg Absent | none | scaffold **t08** |
| F-COV-01 | Low | **TASKED** | AC-L15-03 Scope `listDebtPayloads` chain | none | scaffold **t09** |
| F-INFO-01 | Info | **WAIVED** | `reason=info-nonblocking` · unit contour ≠ live postgres | none | audit + gate honesty |
| F-INFO-02 | Info | **TASKED** | gate AC-L15-03 evidence imprecise | none | scaffold **t08** (post-t09 sync) |

### Counts

| CLOSED | TASKED | WAIVED | new_story |
|--------|--------|--------|-----------|
| **0** | **2 tasks** (5 gap IDs) | **1** | **0** |

**OPEN TASKED gaps:** F-DOC-01 · F-DOC-02 · F-DOC-03 · F-COV-01 · F-INFO-02 — await **P6** `run_mode=capylpost15_dec21_p5_gap`

## Handoff

| Lens | Status |
|------|--------|
| **Product AC/DoD (P4 VAL code-backed)** | **yes** — `LPOST-15` **6** passing Soft≠Live @ audit `10:55:00Z` |
| **OPEN gap-list (VAL)** | **5** TASKED + **1** WAIVED — **≠** empty until P6 |
| **Story lifecycle DONE** | **not asserted** — await P6 gap · then OP P7/P8 |

## gap | severity | disposition | reason | follow_up | task/story path | files

| gap | severity | disposition | reason | follow_up | task/story path | files (P6) |
|-----|----------|-------------|--------|-----------|-----------------|------------|
| F-DOC-01 | Low | TASKED | backlog SSOT | none | …/t08-backlog-pipeline-gate-ssot-sync/ | backlog STORY L18–86 |
| F-DOC-02 | Low | TASKED | Validation Gate | none | …/t08-backlog-pipeline-gate-ssot-sync/ | Validation Gate L81–86 |
| F-DOC-03 | Low | TASKED | INDEX footer | none | …/t08-backlog-pipeline-gate-ssot-sync/ | `INDEX.md` L27 |
| F-COV-01 | Low | TASKED | listDebtPayloads chain | none | …/t09-audit-f-cov-01-list-debt-payloads-roundtrip/ | `lpost15-*-soft.test.js` |
| F-INFO-01 | Info | WAIVED | info-nonblocking | none | — | `MemoryLedgerMigrateStore` writer spy |
| F-INFO-02 | Info | TASKED | gate evidence row | none | …/t08-backlog-pipeline-gate-ssot-sync/ | gate AC-L15-03 |