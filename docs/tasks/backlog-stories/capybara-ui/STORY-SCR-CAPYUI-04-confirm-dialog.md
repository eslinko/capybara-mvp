# STORY-SCR-CAPYUI-04 — CapyConfirmationDialog

## Meta
- **Key:** `STORY-SCR-CAPYUI-04-confirm-dialog`
- **Epic:** `EPIC-SCR-CAPYUI`
- **Status:** ⛔ Cancelled Soft≠Live · SPA confirm superseded Soft≠Live · MCP confirm_token Present Soft≠Live
- **Depends:** CAPYUI-02b
- **Closes:** C2, T6
- **Mockup:** [mockup-05](../UX/mockups/mockup-05-capybara-ui-confirm-modal.md)
- **Execution skill:** `vue-expert`

## Зачем простыми слovами
Единый confirm dialog для всех 5 operations: preview review + Confirm/Cancel. **Без retype sum** (T6 — overrides interview).

## Scope
- Component `CapyConfirmationDialog.vue`
- Dynamic title per operation (mockup-05 §6)
- Transaction Preview read-only (mockup-05 §8)
- Warning box for irreversible action
- Buttons: Cancel, Confirm
- Success state replaces content (mockup-05 §12)
- Error banner + Retry / Back to Form (mockup-05 §13)
- Close protection: Discard changes? (mockup-05 §14)
- Animation: fade + scale (mockup-05 §15)

## Out of scope
- Form fields (CAPYUI-02a)
- API calls (CAPYUI-02b orchestrates)

## Acceptance Criteria
- [ ] Preview matches form output; not editable
- [ ] **No** retype amount field
- [ ] Success shows Open Transaction / Open Journal / Close
- [ ] Escape/X shows discard confirm when dirty
- [ ] All 5 operation titles correct

## Validation Gate
- [ ] Visual checklist vs mockup-05
- [ ] ROADMAP.md #31 → validated
**Validated:** _pending_

## Mockup mapping
| §5–14 | full dialog spec |
| T6 | no retype sum |
