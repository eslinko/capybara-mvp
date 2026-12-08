# STORY-SCR-CAPY-SRV-04 — Product actions API

## Meta
- **Key:** `STORY-SCR-CAPY-SRV-04-product-actions-api`
- **Epic:** `EPIC-SCR-CAPY-SRV`
- **Status:** ⛔ Cancelled Soft≠Live · product actions via host/MCP Soft≠Live · Express cancelled
- **Depends:** SRV-01, CAPY-12, CAPY-07..11
- **Blocks:** CAPYUI-02b
- **Closes:** C1
- **Mockup:** [mockup-04](../UX/mockups/mockup-04-capybara-ui-actions-runner.md)
- **Execution skill:** `javascript-pro`

## Scope
- `POST /api/product-actions/:key` — validate, return `{ status: 'needs_confirm', confirmToken, preview }`
- `POST /api/product-actions/:key/confirm` — `{ confirmToken }` → execute
- `GET /api/daily-payment/preview` — query params for CAPY-09 preview
- `localOnly` middleware — routes not mounted in readonly build (R6)
- Keys: exchange_to_fiat, payment, daily_payment, pay_entrega, abstract_payment

## Acceptance Criteria
- [ ] All 5 keys return preview in mock mode
- [ ] Confirm executes and writes journal
- [ ] Readonly build returns 404 on POST routes
- [ ] confirmToken expires / single-use

## Validation Gate
- [ ] Integration tests all 5 keys mock mode
- [ ] ROADMAP.md #23 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-04 §8–12 | each product key |
