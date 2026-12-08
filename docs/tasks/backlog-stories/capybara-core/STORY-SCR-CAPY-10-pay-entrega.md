# STORY-SCR-CAPY-10 — Product action: Pay Entrega

## Meta
- **Key:** `STORY-SCR-CAPY-10-pay-entrega`
- **Epic:** `EPIC-SCR-CAPY-CORE`
- **Status:** ⛔ Cancelled Soft≠Live · Express/CORE track superseded Soft≠Live
- **Depends:** CAPY-12
- **Closes:** C4
- **Mockup:** [mockup-04 §11](../UX/mockups/mockup-04-capybara-ui-actions-runner.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми слovами
Новая операция: parent переводит ребёнку за Entrega (CIDEAD), с entregaId и comment.

## Scope
- Product key: `pay_entrega`
- Params: `child`, `amount`, `entregaId`, `comment`
- Transfer: parent → child (parent key)
- Journal: `operation:pay_entrega`, `entrega_id`, positive amount display for child

## Acceptance Criteria
- [ ] Mock transfer writes journal with entrega_id + comment
- [ ] Uses parent signer for parent→child direction
- [ ] Unit + mock E2E test

## Validation Gate
- [ ] `cd capybara && npm test`
- [ ] ROADMAP.md #17 → validated
**Validated:** _pending_

## Mockup mapping
| Mockup §11 | AC |
|------------|-----|
| Entrega ID field | entrega_id |
| CIDEAD · Entrega N | comment/entrega format |
| Parent→child + | transfer direction |
