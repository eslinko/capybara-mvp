# STORY-SCR-CAPY-MINT-04 — Operator docs (mint UI map)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-04-operator-docs`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T10:34:28Z)
- **Canonical path:** `capybara/scripts/README-mint.md` + one link from USER-MANUAL
- **Depends:** MINT-03
- **Gap:** [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · G8
- **Execution skill:** `javascript-pro` (docs)
- **source:** `backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-04-operator-docs.md`
- **Package:** `pkg-000015-20261012-capy-mint-04-docs`

## Зачем простыми словами
Оператор не должен путать mint UI с `deploy.js` (деплой CAPY) и `delpoy-family-token.js` (FamilyToken). Нужна короткая инструкция: как открыть страницу, где править константы (адрес + RPC), что mint = доэммиссия на задеплоенном контракте.

## Scope
- **Один SSOT доки для mint UI:** секция в [`capybara/docs/manuals/USER-MANUAL.md`](../../../../../manuals/USER-MANUAL.md) (предпочтительно — рядом с CLI-разделами) **или**, если USER-MANUAL слишком CLI-only, короткий [`capybara/scripts/README-mint.md`](../../../../../../scripts/README-mint.md) + **одна** ссылка из USER-MANUAL. Зафиксировать выбранный путь в AC при реализации (не два полных дубля).
- Содержание минимум:
  - назначение: доэммиссия $CAPY через `CapybaraToken.mint`
  - файлы: `capybara-mint-v2.html`, `capybara-mint-config.js`, `capybara-mint.js`
  - константы: адрес + `POLYGON_RPC_URL` (+ explorer/decimals) — править в config
  - как открыть локально (file:// / простой static server)
  - предупреждение: PK только локально в браузере; не коммитить ключи/RPC API key
  - карта «не путать»: `deploy.js` = деплой нового CAPY; `delpoy-family-token.js` = FamilyToken; mint UI ≠ оба
  - ссылка на gap-анализ
- Не раздувать USER-MANUAL эпиком ACT/UI.

## Acceptance Criteria
- [x] Операторская инструкция mint UI доступна по одному каноническому пути (USER-MANUAL § или README-mint + ссылка)
- [x] Упомянуты config-константы (адрес + Polygon RPC)
- [x] Явно разведены deploy / family-token / mint UI
- [x] Ссылка на [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md)

## Вне scope
- Переписывание всего USER-MANUAL
- MetaMask guide
- Изменение кода mint (кроме docstring однострочника при необходимости)

## Точки в коде (ожидаемые)
- `capybara/docs/manuals/USER-MANUAL.md` и/или `capybara/scripts/README-mint.md`
- Ссылки на `capybara/scripts/capybara-mint-*.{html,js}`

## Task queue (pkg-000015)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-choose-canonical-doc-path](task-scr-capybara-t01-choose-canonical-doc-path/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-write-open-constants-warnings](task-scr-capybara-t02-write-open-constants-warnings/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-artifact-map-g8](task-scr-capybara-t03-artifact-map-g8/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-cross-link-epic](task-scr-capybara-t04-cross-link-epic/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-audit-epic-active-pkg-line](task-scr-capybara-t05-audit-epic-active-pkg-line/README.md) | ✅ Done (`capymint04_audit_followup`) |

## Validation Gate
- [x] Doc path exists; link to gap; deploy vs mint vs family-token clarified
- [x] Constants (address + RPC) documented
**Validated:** PASS 2026-10-12T10:34:28Z · npm test 147 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-MINT-04-operator-docs.md](story-acceptance-gate-STORY-SCR-CAPY-MINT-04-operator-docs.md)
