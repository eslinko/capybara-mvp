# Story acceptance gate — STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show

- **Story:** fine event_id on fine() / debt.show card Soft≠Live
- **Package:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show.yaml`
- **Result:** **PASS** Soft≠Live (unit) · **≠** lifecycle DONE · **≠** Live Pass · **≠** REQ-01 Accept
- **Date:** 2026-12-21
- **Verified:** `2026-12-21T13:19:36Z` (mocha `debt10-fine-event-id-soft.test.js` **4/4**)
- **Skill:** javascript-pro
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`
- **Lock:** SQL harvest forbidden · dummy UUID forbidden · MHARD-12/13 **BLOCKED** unchanged · §Now REQ-08

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| После успешного fine host JSON содержит непустой fine id | PASS | unit t01/t03 · `fineRes.fineId` === writer `event_id` |
| `debt.show` того же `debtId` позволяет снять этот id без SQL | PASS | unit t02 · `card.activeFines[0].fineId` |
| `debt.cancel_fine` с этим id доходит до domain (ключ FINE_ID — SOA-22) | PASS (unit path) | unit cancel omits cancelled from `activeFines`; full E35 → MHARD-16 |

## Commands (live verification)

```bash
cd capybara && npx mocha tests/unit/debt10-fine-event-id-soft.test.js
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```