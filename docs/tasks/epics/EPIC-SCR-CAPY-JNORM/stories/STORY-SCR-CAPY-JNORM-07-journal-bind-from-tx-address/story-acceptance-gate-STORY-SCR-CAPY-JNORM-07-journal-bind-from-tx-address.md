# Story acceptance gate — STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address

- **Story:** Journal bind from tx address Soft≠Live
- **Package:** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address.yaml`
- **Result:** **PASS Soft≠Live** · Soft AC Present · Live Pass Absent · ≠ invent Live Pass / REQ-16 Done
- **Date:** 2026-12-07T16:39:25Z
- **Skill:** javascript-pro
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`

| AC | Status | Evidence |
|----|--------|----------|
| AC-BIND-01 Soft≠Live | PASS | `tests/unit/jnorm07-journal-bind-from-tx-address.test.js` t03 · `appendDebtEvent` + txAddress + memberships fixture |
| AC-BIND-02 Soft≠Live | PASS | `resolveMembershipBindByAddress` + address-first in `resolveJournalBindOrNull` · `WalletRegistry` tx address in `enrichJournalAppendParams` |
| AC-BIND-03 Soft≠Live | PASS | t04 FailClosed `EJOURNAL_BIND_REQUIRED` on unknown address + `gfl_reality` |
| AC-BIND-04 Soft≠Live | PASS | Shared `enrichJournalAppendParams` on Debt/Advance/Daily/Activity actions (CLI + MCP `actionInvoker` router path) |
| Soft≠Live · ≠ invent Live Pass / REQ-16 Done | PASS | Soft honesty lock |

## OPEN residual Soft≠Live

- Live Pass Absent · remigrate apply / Live CLI smoke OOS (OP go)
- ≠ invent REQ-16 Done

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test -- --grep JNORM-07
```