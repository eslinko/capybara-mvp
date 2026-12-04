# STORY-SCR-CAPY-MINT-04 — Operator docs (mint UI map)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-04-operator-docs`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T10:34:28Z) → [pipeline](../../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-04-operator-docs/) · pkg-000015 · gate PASS
- **Canonical path:** `capybara/scripts/README-mint.md` + one link from USER-MANUAL
- **Depends:** MINT-03
- **Gap:** [gap…](../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · G8
- **Execution skill:** `javascript-pro` (docs)

## Зачем простыми словами
Оператор не должен путать mint UI с `deploy.js` (деплой CAPY) и `delpoy-family-token.js` (FamilyToken). Нужна короткая инструкция: как открыть страницу, где править константы (адрес + RPC), что mint = доэммиссия на задеплоенном контракте.

## Scope
- **Один SSOT доки для mint UI:** секция в [`capybara/docs/manuals/USER-MANUAL.md`](../../../manuals/USER-MANUAL.md) (предпочтительно — рядом с CLI-разделами) **или**, если USER-MANUAL слишком CLI-only, короткий [`capybara/scripts/README-mint.md`](../../../../scripts/README-mint.md) + **одна** ссылка из USER-MANUAL. Зафиксировать выбранный путь в AC при реализации (не два полных дубля).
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
- [x] Ссылка на [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md)

## Вне scope
- Переписывание всего USER-MANUAL
- MetaMask guide
- Изменение кода mint (кроме docstring однострочника при необходимости)

## Точки в коде (ожидаемые)
- `capybara/docs/manuals/USER-MANUAL.md` и/или `capybara/scripts/README-mint.md`
- Ссылки на `capybara/scripts/capybara-mint-*.{html,js}`

## Subtasks

### t01 — Выбрать канонический doc path
- **Цель:** один SSOT без дубля длинных инструкций.
- **AC/DoD:**
  - [x] Решение записано в story AC / PR note: «USER-MANUAL §X» **или** «README-mint.md + link from USER-MANUAL»
- **Где:** docs
- **Out:** два полных копипаста
- **Проверка:** один primary file

### t02 — Написать инструкцию (open + constants + warnings)
- **Цель:** оператор может пользоваться без чтения gap целиком.
- **AC/DoD:**
  - [x] Шаги открытия HTML
  - [x] Где менять `CAPY_TOKEN_ADDRESS` и `POLYGON_RPC_URL`
  - [x] Security: PK / API key не в git
- **Где:** выбранный doc
- **Out:** —
- **Проверка:** peer read 2 мин

### t03 — Карта артефактов (G8)
- **Цель:** снять путаницу имён.
- **AC/DoD:**
  - [x] Таблица или список: mint UI / `deploy.js` / `delpoy-family-token.js` — роли одной строкой каждая
  - [x] Ссылка на gap
- **Где:** тот же doc
- **Out:** рефактор имён скриптов на диске
- **Проверка:** имена файлов совпадают с репо

### t04 — Cross-link backlog / epic (optional one-liner)
- **Цель:** discoverability из epic.
- **AC/DoD:**
  - [x] В `EPIC-SCR-CAPY-MINT.md` или Related docs INDEX — ссылка на готовую инструкцию (если ещё нет)
- **Где:** epic / INDEX Related
- **Out:** —
- **Проверка:** relative link resolves

## Validation Gate
- [x] Doc path exists; link to gap; deploy vs mint vs family-token clarified
- [x] Constants (address + RPC) documented
**Validated:** PASS 2026-10-12T10:34:28Z · npm test 147 passing
