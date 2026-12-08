# STORY-SCR-CAPYUI-02b — Actions submit + preview flow

## Meta
- **Key:** `STORY-SCR-CAPYUI-02b-actions-submit-flow`
- **Epic:** `EPIC-SCR-CAPYUI`
- **Status:** ⛔ Cancelled Soft≠Live · SPA submit superseded Soft≠Live
- **Depends:** CAPYUI-02a, SRV-04
- **Blocks:** CAPYUI-04
- **Closes:** C1
- **Mockup:** [mockup-04](../UX/mockups/mockup-04-capybara-ui-actions-runner.md)
- **Execution skill:** `vue-expert`

## Зачем простыми слovами
Submit кнопки вызывают SRV-04 preview, открывают confirm dialog (CAPYUI-04), выполняют confirm flow.

## Scope
- Wire forms to `POST /api/product-actions/:key` → preview response
- Daily Payment: call `GET /api/daily-payment/preview` before submit
- Open CAPYUI-04 dialog with preview payload
- On confirm: `POST.../confirm` → success/error states
- Success: Open Transaction / Open Journal / Close (mockup-05 §12)
- Error: Retry / Back to Form (mockup-05 §13)
- Mock mode E2E for all 5 operations

## Out of scope
- Confirm dialog component internals (CAPYUI-04)
- Core product logic

## Acceptance Criteria
- [ ] All 5 operations complete in CAPY_MODE=mock
- [ ] Preview shown before confirm
- [ ] Success navigates to Journal option works
- [ ] Error keeps form data

## Validation Gate
- [ ] E2E mock: 5 operations submit
- [ ] ROADMAP.md #30 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-04 submit | API wire |
| mockup-05 success/error | post-confirm states |
