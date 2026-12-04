# STORY-SCR-CAPY-MINT-03 — Wire HTML to mint module (фронт остаётся)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-03-wire-html-to-module`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T10:28:20Z) → [pipeline](../../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-03-wire-html-to-module/) · pkg-000014 · gate PASS
- **Depends:** MINT-01, MINT-02
- **Blocks:** MINT-04
- **Gap:** [gap…](../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · T1, T2, G1 UI
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
HTML-страница mint остаётся операторским UI, но перестаёт содержать inline mint-логику и дубль адреса. Подключает config + mint.js; info-box показывает адрес из константы; submit по-прежнему делает реальный on-chain `mint`.

## Scope
- Обновить `capybara/scripts/capybara-mint-v2.html`:
  - сохранить разметку/CSS/форму (PK, to, amount, gas) — T1
  - убрать inline блок констант + submit-handler (бывший L403–499), оставить минимальный bootstrap или вызов init из mint.js
  - подключить scripts в порядке: ethers CDN → `capybara-mint-config.js` → `capybara-mint.js`
  - info-box Contract: **не** отдельная захардкоженная строка; заполнение из `CAPY_TOKEN_ADDRESS` (JS при load или единственный источник)
- PK textarea flow **сохранить** (G7 out of epic — не MetaMask).
- Ручной smoke: открыть HTML (file:// или простой static serve), убедиться что форма жива; при наличии owner key + рабочего RPC — успешный mint (операторская проверка; в gate достаточно структурного + dry review если нет ключа).

## Acceptance Criteria
- [x] В HTML нет второго `const CONTRACT_ADDRESS = "0x…"` / дубля адреса вне отображения из config
- [x] Inline mint submit-логика удалена; логика в `capybara-mint.js`
- [x] Script tags: ethers + config + mint (порядок корректен)
- [x] Info-box показывает тот же адрес, что `CAPY_TOKEN_ADDRESS` в config
- [x] Submit по-прежнему вызывает `mint` на задеплоенном адресе (реальная доэммиссия, не mock)
- [x] `deploy.js` / `delpoy-family-token.js` не изменены

## Вне scope
- Операторская дока (MINT-04)
- MetaMask; CI Playwright
- Редизайн CSS (косметика без нужды)

## Точки в коде (ожидаемые)
- `capybara/scripts/capybara-mint-v2.html` — правка
- `capybara/scripts/capybara-mint-config.js`, `capybara-mint.js` — consume

## Subtasks

### t01 — Script tags + load order
- **Цель:** HTML загружает ethers → config → mint.
- **AC/DoD:**
  - [x] Три script: CDN ethers (как сейчас 6.10.0 или pinned), relative `capybara-mint-config.js`, `capybara-mint.js`
  - [x] Пути работают при открытии файла из `scripts/` (relative basename)
- **Где:** `capybara-mint-v2.html` `<head>` / перед `</body>`
- **Out:** логика mint
- **Проверка:** view-source / open DevTools — нет 404 на local scripts (при serve)

### t02 — Info-box address from config
- **Цель:** один SSOT адреса в UI.
- **AC/DoD:**
  - [x] Убрать дублирующую литеральную строку адреса из статического HTML **или** заменить на placeholder `#contractAddress` заполняемый из config на DOMContentLoaded
  - [x] Отображаемый адрес === `CAPY_TOKEN_ADDRESS`
- **Где:** HTML info-box + init в mint.js или маленький inline **только** для `textContent = config…` (предпочтительно init в mint.js)
- **Out:** —
- **Проверка:** change config address temporarily → UI reflects (dev check)

### t03 — Remove inline mint script; bind form
- **Цель:** G2 закрыт в HTML.
- **AC/DoD:**
  - [x] Удалён большой inline `<script>` с Wallet/Contract/mint
  - [x] `#mintForm` submit bound через mint.js entry
  - [x] Disable button / loader / status classes сохраняют UX
- **Где:** HTML + mint.js init
- **Out:** CSS rewrite
- **Проверка:** grep HTML — нет `contract.mint` / `JsonRpcProvider` внутри файла

### t04 — Manual smoke checklist
- **Цель:** T2 подтверждён структурно (+ опц. live).
- **AC/DoD:**
  - [x] Checklist в verification note: form renders; validation errors still show; (optional live) mint tx on Polygonscan
  - [x] Deploy scripts untouched
- **Где:** story gate / short note in pipeline later
- **Out:** —
- **Проверка:** grep HTML `CONTRACT_ADDRESS` литерал — отсутствует; `git diff` deploy scripts empty

## Validation Gate
- [x] HTML без inline mint; script order ok; address from config
- [x] Manual: страница открывается, форма реагирует на invalid input
- [x] (Optional) live mint with owner key
**Validated:** PASS 2026-10-12T10:28:20Z · npm test 147 passing
