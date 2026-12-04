# STORY-SCR-CAPY-MINT-03 — Wire HTML to mint module (фронт остаётся)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-03-wire-html-to-module`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T10:28:20Z)
- **Depends:** MINT-01, MINT-02
- **Blocks:** MINT-04
- **Gap:** [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · T1, T2, G1 UI
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-03-wire-html-to-module.md`
- **Package:** `pkg-000014-20261012-capy-mint-03-wire`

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

## Task queue (pkg-000014)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-script-tags-load-order](task-scr-capybara-t01-script-tags-load-order/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-infobox-address-from-config](task-scr-capybara-t02-infobox-address-from-config/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-remove-inline-bind-form](task-scr-capybara-t03-remove-inline-bind-form/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-manual-smoke-gate](task-scr-capybara-t04-manual-smoke-gate/README.md) | ✅ Done |

## Validation Gate
- [x] HTML без inline mint; script order ok; address from config
- [x] Manual: страница открывается, форма реагирует на invalid input
- [x] (Optional) live mint with owner key
**Validated:** PASS 2026-10-12T10:28:20Z · npm test 147 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-MINT-03-wire-html-to-module.md](story-acceptance-gate-STORY-SCR-CAPY-MINT-03-wire-html-to-module.md)
