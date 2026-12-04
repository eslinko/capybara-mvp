# EPIC-SCR-CAPYUI — Capybara Family Wallet (Vue 3 UI)

> **Профиль:** web · **Префикс story:** `STORY-SCR-CAPYUI-*`  
> **Package:** `capybara/packages/web`  
> **SSOT UX:** [UX/mockups/](../UX/mockups/) mockup-00 … mockup-05 (+ mockup-02a)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · stories #25–31

## Зачем

Веб-интерфейс Family Wallet: Dashboard / Journal / Actions (EN default + i18n), 5 product operations по mockup-04, confirm dialog по mockup-05 (preview review, **без** retype sum).

> **Supersedes** interview 2026-07-02 where noted: actions 0–3 → 5 UX operations; RU-only → EN+i18n; 2 tabs → 3-nav; backend scope moved to EPIC-SCR-CAPY-SRV.

## Модель безопасности

- **Readonly deploy:** только просмотр (health, dashboard, logs); без ключей и POST actions.
- **Local:** полный функционал actions через SRV-04; боевой режим только через `capybara/.env`, не из UI.
- Header **не показывает** mock/production badge (mockup-02).

## Stories

| Key | Story | Mockup |
|-----|-------|--------|
| 00 | [CAPYUI-00 — app shell + design system](STORY-SCR-CAPYUI-00-app-skeleton-and-design-system.md) | mockup-00, 01, 02 |
| 05 | [CAPYUI-05 — i18n scaffold](STORY-SCR-CAPYUI-05-i18n-scaffold.md) | mockup-02 |
| 03 | [CAPYUI-03 — Dashboard](STORY-SCR-CAPYUI-03-dashboard.md) | mockup-02, 02a |
| 01 | [CAPYUI-01 — Journal](STORY-SCR-CAPYUI-01-log-viewer.md) | mockup-03 |
| 02a | [CAPYUI-02a — action forms](STORY-SCR-CAPYUI-02a-actions-forms.md) | mockup-04 |
| 02b | [CAPYUI-02b — submit flow](STORY-SCR-CAPYUI-02b-actions-submit-flow.md) | mockup-04 |
| 04 | [CAPYUI-04 — confirm dialog](STORY-SCR-CAPYUI-04-confirm-dialog.md) | mockup-05 |

**Superseded:** [CAPYUI-02 (legacy)](STORY-SCR-CAPYUI-02-actions-runner.md) — split into 02a/02b; do not implement.

## Epic Goal

- [ ] `npm run build` in `packages/web` succeeds
- [ ] 3-nav EN shell matches mockup-02
- [ ] Journal filters match mockup-03 (5 operation types)
- [ ] 5 action forms + confirm E2E in mock mode
- [ ] Visual checklist vs mockups documented in validation

## Порядок

00 → 05 → (03, 01 после SRV-05/03) → 02a → 02b → 04

## Зависит от

EPIC-SCR-CAPY-SRV, EPIC-SCR-CAPY-CORE (product APIs).
