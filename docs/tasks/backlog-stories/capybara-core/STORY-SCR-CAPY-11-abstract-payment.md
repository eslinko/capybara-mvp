# STORY-SCR-CAPY-11 — Product action: Abstract Payment

## Meta
- **Key:** `STORY-SCR-CAPY-11-abstract-payment`
- **Epic:** `EPIC-SCR-CAPY-CORE`
- **Status:** ⛔ Cancelled Soft≠Live · Express/CORE track superseded Soft≠Live
- **Depends:** CAPY-12
- **Closes:** C4
- **Mockup:** [mockup-04 §12](../UX/mockups/mockup-04-capybara-ui-actions-runner.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми слovами
Reward (+CAPY to child) или Charge (-CAPY from child) с обязательным comment — manual adjustment.

## Scope
- Product key: `abstract_payment`
- Params: `child`, `direction: reward|charge`, `amount`, `comment` (required)
- Reward: parent→child; Charge: child→parent (or pool per spec)
- Journal: `operation:abstract_payment`

## Acceptance Criteria
- [ ] Reward and charge paths both work in mock
- [ ] Comment required
- [ ] Journal sign matches direction in UI export

## Validation Gate
- [ ] `cd capybara && npm test`
- [ ] ROADMAP.md #18 → validated
**Validated:** _pending_

## Mockup mapping
| Mockup §12 | AC |
|------------|-----|
| Reward/Charge toggle | direction param |
| Required comment | reject empty |
| Row 6 example | comment in journal |
