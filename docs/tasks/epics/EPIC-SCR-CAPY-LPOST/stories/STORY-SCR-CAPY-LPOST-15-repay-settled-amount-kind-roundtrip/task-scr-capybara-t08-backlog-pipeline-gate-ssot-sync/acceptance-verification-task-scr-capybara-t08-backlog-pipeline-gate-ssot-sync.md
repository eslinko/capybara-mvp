# Acceptance verification — t08 backlog/pipeline/gate SSOT

- **Task:** `task-scr-capybara-t08-backlog-pipeline-gate-ssot-sync`
- **Wave:** `run_mode=capylpost15_dec21_p5_gap`
- **Closed:** `2026-12-21T10:56:30Z`
- **Gaps closed:** F-DOC-01 · F-DOC-02 · F-DOC-03 · F-INFO-02

## Checks

| Check | Result |
|-------|--------|
| Backlog Problem/Verified/Nested T post-P3 | PASS |
| Validation Gate `[x]` · no «Product code Absent» | PASS |
| Package INDEX footer LPOST-15 + **pkg-000213** | PASS |
| Gate AC-L15-03 cites mapper + `listDebtPayloads` (post t09) | PASS |
| F-INFO-01 WAIVED honesty (unit ≠ live postgres) in gate Verified | PASS |
| **≠** LPOST Pass / Live Pass claimed | PASS |
| `rg "amountPart.*только" backlog STORY-15` | empty |

## Evidence paths

- `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`
- `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/INDEX.md`
- `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip/story-acceptance-gate-STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`