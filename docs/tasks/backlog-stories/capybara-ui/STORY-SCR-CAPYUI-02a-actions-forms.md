# STORY-SCR-CAPYUI-02a — Action forms (5 operations)

## Meta
- **Key:** `STORY-SCR-CAPYUI-02a-actions-forms`
- **Epic:** `EPIC-SCR-CAPYUI`
- **Status:** ⛔ Cancelled Soft≠Live · SPA forms superseded Soft≠Live · actions via MCP Soft≠Live
- **Depends:** CAPYUI-00, CAPYUI-05
- **Blocks:** CAPYUI-02b
- **Closes:** C1 (partial), C2
- **Mockup:** [mockup-04 runner](../UX/mockups/mockup-04-capybara-ui-actions-runner.md)
- **Execution skill:** `vue-expert`

## Зачем простыми слovами
Страница Actions: 5 expandable cards с формами по mockup-04 — без submit logic (это 02b).

## Scope
- Route `/actions`
- 5 cards: Exchange to Fiat, Payment, Daily Payment, Pay Entrega, Abstract Payment
- Each card: expand/collapse, form fields per mockup-04 §8–12
- Form validation (client-side): required comment, split % = 100, etc.
- States: default, expanded, validation error (mockup-04 + mockup-02a)
- Local-only route guard (redirect or message in readonly)
- **No API calls yet** — emit preview payload to parent/store for 02b

## Out of scope
- Submit / confirm (CAPYUI-02b, CAPYUI-04)
- Backend (SRV-04)

## Acceptance Criteria
- [ ] All 5 forms render per mockup-04 field lists
- [ ] Client validation matches mockup rules
- [ ] Expandable card UX matches mockup states
- [ ] EN labels (i18n keys ready)

## Validation Gate
- [ ] Visual checklist vs mockup-04 §8–12
- [ ] ROADMAP.md #29 → validated
**Validated:** _pending_

## Mockup mapping
| §8 | Exchange form |
| §9 | Payment form |
| §10 | Daily Payment + skipped days UI |
| §11 | Pay Entrega |
| §12 | Abstract Payment |
