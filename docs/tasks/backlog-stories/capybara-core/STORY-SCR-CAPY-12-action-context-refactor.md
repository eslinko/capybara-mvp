# STORY-SCR-CAPY-12 — ActionContext refactor + ProductAction router

## Meta
- **Key:** `STORY-SCR-CAPY-12-action-context-refactor`
- **Epic:** `EPIC-SCR-CAPY-CORE`
- **Status:** ⛔ Cancelled Soft≠Live · Action/host inject Present Soft≠Live · CORE refactor track superseded
- **Depends:** CAPY-06
- **Blocks:** CAPY-07..11, SRV-04
- **Closes:** T4, O4
- **Mockup:** [mockup-05](../UX/mockups/mockup-05-capybara-ui-confirm-modal.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Actions сегодня читают только `process.env`. Web/API нужен params object и injectable confirmFn без ломания CLI.

## Scope
- `ActionContext` — `{ params, confirmFn, launchedBy, source: 'cli'|'api' }`
- `ProductActionRouter` — map UX keys → legacy action runners
- CLI path: build context from env (backward compat)
- API path: build context from HTTP body + confirm promise
- Refactor `actions/index.js` to accept optional context; env fallback when absent

## Out of scope
- Individual product action logic (CAPY-07..11)
- Express routes (SRV-04)

## Change propagation
| File | Change |
|------|--------|
| `actions/index.js` | ActionContext |
| new `product-actions/ProductActionRouter.js` | router |
| `daily-payments/confirmPayment.js` | accept injected confirmFn |

## Acceptance Criteria
- [ ] CLI `CAPYBARA_ACTION=1..3` unchanged with env-only invocation
- [ ] Programmatic call with params object works without env mutation
- [ ] `confirmFn` injection replaces TTY for API source
- [ ] 113 baseline tests still pass

## Validation Gate
- [ ] `cd capybara && npm test`
- [ ] `CAPYBARA_ACTION=0 node scripts/capybara.js`
- [ ] ROADMAP.md #13 → validated
**Validated:** _pending_

## Mockup mapping
| Mockup section | AC |
|----------------|-----|
| mockup-05 confirm flow | injectable confirmFn |
