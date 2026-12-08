# STORY-SCR-CAPYUI-00 — App shell + design system (EN, 3-nav)

> **Supersedes** interview 2026-07-02: RU-only → EN default; 2 tabs → Dashboard/Journal/Actions; `CAPYUI_MODE` → `CAPYBARA_UI_MODE`; backend scope → EPIC-SCR-CAPY-SRV.

## Meta
- **Key:** `STORY-SCR-CAPYUI-00-app-skeleton-and-design-system`
- **Epic:** `EPIC-SCR-CAPYUI`
- **Status:** ⛔ Cancelled Soft≠Live · SPA UI superseded by MCP/Skill UI channel Soft≠Live
- **Depends:** SRV-01, SRV-02
- **Blocks:** CAPYUI-01, 03, 05, 02a
- **Closes:** C2 (partial)
- **Mockup:** [mockup-00](../UX/mockup-00-capybara-ui-design-system/), [mockup-01](../UX/mockup-00-capybara-ui-design-system/mockup-01-capybara-ui-logo-lockup.md), [mockup-02](../UX/mockups/mockup-02-capybara-ui-app-shell.md)
- **Execution skill:** `javascript-pro`, `vue-expert`

## Зачем простыми слovами
Каркас Family Wallet: Vue 3 app в `packages/web`, EN интерфейс, навигация Dashboard / Journal / Actions, design tokens из mockup-00, connection status из /api/health.

## Scope
- **Web package:** Vue 3 + Vite in `capybara/packages/web`
- App shell: header with logo (mockup-01), 3-nav links, language switcher placeholder (CAPYUI-05 fills)
- Connection status badge: Connected / Offline from SRV-02
- **Do NOT show** mock/production mode in header (mockup-02)
- Design tokens: CSS variables from [css-tokens.md](../UX/mockup-00-capybara-ui-design-system/css-tokens.md), [vue-mapping.md](../UX/mockup-00-capybara-ui-design-system/vue-mapping.md)
- Router: `/`, `/journal`, `/actions` placeholder views
- Dev: Vite proxy to server; prod: server serves `web/dist`
- Readonly: no actions route guard at UI level (server also blocks POST)

## Out of scope
- Dashboard content (CAPYUI-03)
- Journal table (CAPYUI-01)
- Action forms (CAPYUI-02a)
- i18n resources (CAPYUI-05)
- Express routes (SRV-*)

## Change propagation
| Path | Change |
|------|--------|
| `packages/web/` | new Vue app |
| `packages/server/` | serve static from SRV-01 |

## Acceptance Criteria
- [ ] `npm run build` in packages/web succeeds
- [ ] Header shows logo + Dashboard/Journal/Actions (EN)
- [ ] Connection status reflects /api/health
- [ ] No mock/gfl badge in header
- [ ] Light theme tokens applied (mockup-00)

## Validation Gate
- [ ] `cd capybara/packages/web && npm run build`
- [ ] Manual smoke: nav + connection badge
- [ ] ROADMAP.md #25 → validated
**Validated:** _pending_

## Mockup mapping
| Section | AC |
|---------|-----|
| mockup-02 §3 Header | 3-nav EN |
| mockup-02 connection | Connected/Offline |
| mockup-00 tokens | CSS variables |
| mockup-01 | logo + favicon |
