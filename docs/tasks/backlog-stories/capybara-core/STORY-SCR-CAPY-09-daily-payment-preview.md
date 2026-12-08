# STORY-SCR-CAPY-09 — Product action: Daily Payment + preview

## Meta
- **Key:** `STORY-SCR-CAPY-09-daily-payment-preview`
- **Epic:** `EPIC-SCR-CAPY-CORE`
- **Status:** ⛔ Cancelled Soft≠Live · daily payments Present in core Soft≠Live · preview fence → MCP-11 Soft≠Live
- **Depends:** CAPY-12
- **Closes:** T2, C1 (partial)
- **Mockup:** [mockup-04 §10](../UX/mockups/mockup-04-capybara-ui-actions-runner.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми слovами
Daily Payment = action 2 + skipped days в расчёте owed + preview до confirm.

## Scope
- Product key: `daily_payment`
- Params: `child`, `from`, `to`, `skippedDays[]`
- `previewDailyPayment()` pure function — returns breakdown without side effects
- Skipped days reduce expected in owed calc
- Journal: `operation:daily_payment`, `type:payment`

## Acceptance Criteria
- [ ] Preview returns owed, breakdown, skipped days effect
- [ ] Skipped days excluded from expected sum
- [ ] Execute path matches CLI action 2 behavior + skippedDays
- [ ] Unit tests for preview edge cases

## Validation Gate
- [ ] `cd capybara && npm test`
- [ ] ROADMAP.md #16 → validated
**Validated:** _pending_

## Mockup mapping
| Mockup §10 | AC |
|------------|-----|
| §10.3 Skipped Days | skippedDays in calc |
| Preview before confirm | previewDailyPayment |
