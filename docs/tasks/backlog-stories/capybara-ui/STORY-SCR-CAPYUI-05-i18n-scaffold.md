# STORY-SCR-CAPYUI-05 — i18n scaffold (EN + RU stub)

## Meta
- **Key:** `STORY-SCR-CAPYUI-05-i18n-scaffold`
- **Epic:** `EPIC-SCR-CAPYUI`
- **Status:** ⛔ Cancelled Soft≠Live · SPA i18n superseded Soft≠Live
- **Depends:** CAPYUI-00
- **Blocks:** CAPYUI-02a
- **Mockup:** [mockup-02 language switcher](../UX/mockups/mockup-02-capybara-ui-app-shell.md)
- **Execution skill:** `vue-expert`

## Зачем простыми слovами
EN default с возможностью переключить язык; RU resource file как stub для будущего.

## Scope
- vue-i18n integration in packages/web
- Default locale: `en`
- Resource files: `locales/en.json`, `locales/ru.json` (stub — key parity with en)
- Language switcher in header (mockup-02)
- Persist preference in localStorage
- All CAPYUI-00 shell strings use i18n keys

## Out of scope
- Full RU translation of all CAPYUI stories (incremental)
- RTL / other locales

## Acceptance Criteria
- [ ] Default UI language is English
- [ ] Switcher toggles en/ru (ru may show EN fallback for missing keys)
- [ ] Shell nav labels translated
- [ ] Preference persists on reload

## Validation Gate
- [ ] Manual: switch en→ru→en
- [ ] ROADMAP.md #26 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-02 header | language switcher |
