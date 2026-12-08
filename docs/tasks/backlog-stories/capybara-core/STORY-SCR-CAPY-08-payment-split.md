# STORY-SCR-CAPY-08 — Product action: Payment (split %)

## Meta
- **Key:** `STORY-SCR-CAPY-08-payment-split`
- **Epic:** `EPIC-SCR-CAPY-CORE`
- **Status:** ⛔ Cancelled Soft≠Live · Express/CORE track superseded Soft≠Live
- **Depends:** CAPY-12
- **Closes:** C1 (partial)
- **Mockup:** [mockup-04 §9](../UX/mockups/mockup-04-capybara-ui-actions-runner.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми слovами
UX «Payment» = charge to pool with split (action 3 all+split) + required comment; несколько tx с общим `group_id`.

## Scope
- Product key: `payment`
- Params: `totalAmount`, `split` (% per child), `comment` (required)
- Multi-tx with shared `group_id` UUID
- Journal rows: `operation:payment`, `type:charge`

## Acceptance Criteria
- [ ] Split % validation sums to 100
- [ ] Multiple journal rows share same `group_id`
- [ ] Comment required — reject if empty
- [ ] Mock E2E test passes

## Validation Gate
- [ ] `cd capybara && npm test`
- [ ] ROADMAP.md #15 → validated
**Validated:** _pending_

## Mockup mapping
| Mockup §9 | AC |
|-----------|-----|
| Split % fields | split validation |
| Comment required | reject empty |
| Rows 2+3 grouped | group_id |
