# STORY-SCR-CAPY-DOC-03 — Relocate analysis and interview docs

## Meta
- **Key:** `STORY-SCR-CAPY-DOC-03-relocate-analysis`
- **Epic:** `EPIC-SCR-CAPY-DOC`
- **Status:** ⛔ Cancelled Soft≠Live · analysis already under capybara/docs/analysis Soft≠Live
- **Depends:** —
- **Closes:** D5
- **Execution skill:** `code-documenter`

## Зачем простыми словами
Интервью и audit-документы capybara должны быть в `capybara/docs/analysis/` как SSOT продукта.

## Scope
- Copy or move `scripts/docs/analysis/*capy*` and relevant interviews to `capybara/docs/analysis/`
- Ensure existing files in `capybara/docs/analysis/` remain canonical
- Update cross-links in CAPYUI/CAPY stories to new paths
- Leave archive pointer in scripts/docs if needed

## Out of scope
- Deleting scripts history

## Acceptance Criteria
- [ ] `interview-capybara-ui-2026-07-02.md` reachable from capybara/docs/analysis/
- [ ] CAPYUI stories link to capybara/docs/analysis paths
- [ ] audit and migration plan linked from INDEX

## Validation Gate
- [ ] Link check
- [ ] ROADMAP.md #9 → validated
**Validated:** _pending_

## Mockup mapping
—
