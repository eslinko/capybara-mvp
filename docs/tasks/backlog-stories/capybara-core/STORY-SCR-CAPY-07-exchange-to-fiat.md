# STORY-SCR-CAPY-07 — Product action: Exchange to Fiat

## Meta
- **Key:** `STORY-SCR-CAPY-07-exchange-to-fiat`
- **Epic:** `EPIC-SCR-CAPY-CORE`
- **Status:** ⛔ Cancelled Soft≠Live · Express/CORE track superseded Soft≠Live · reopen as new Phase5 REQ if needed
- **Depends:** CAPY-12
- **Closes:** C1 (partial)
- **Mockup:** [mockup-04 §8](../UX/mockups/mockup-04-capybara-ui-actions-runner.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
UX «Exchange to Fiat» = sweep child→parent (action 1) с optional comment в журнале.

## Scope
- Product key: `exchange_to_fiat`
- Params: `child`, `amount` (optional full balance), `comment` (optional)
- Journal: `operation:exchange_to_fiat`, `type:sweep`
- Mock mode respected

## Acceptance Criteria
- [ ] Mock run writes journal row with operation + comment
- [ ] Maps to SweepToParentAction correctly
- [ ] Unit test: params → expected sweep call

## Validation Gate
- [ ] `cd capybara && npm test`
- [ ] ROADMAP.md #14 → validated
**Validated:** _pending_

## Mockup mapping
| Mockup §8 | AC |
|-----------|-----|
| Child selector | child param |
| Comment field | comment in journal |
| Amount optional | full balance default |
