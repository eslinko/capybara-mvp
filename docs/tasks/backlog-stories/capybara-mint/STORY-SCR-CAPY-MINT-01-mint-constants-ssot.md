# STORY-SCR-CAPY-MINT-01 — Mint constants SSOT (address + Polygon RPC + peers)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-01-mint-constants-ssot`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T10:10:31Z) → [pipeline](../../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-01-mint-constants-ssot/) · pkg-000012 · gate PASS
- **Depends:** —
- **Blocks:** MINT-02, MINT-03
- **Gap:** [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · G1, G6, T3
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Сейчас адрес контракта и RPC захардкожены дважды внутри HTML (info-box + `const`). Нужна **одна** удобная зона констант: адрес $CAPY, Polygon RPC рядом с ним, explorer, decimals, ABI — чтобы менять в одном месте и не дублировать.

## Scope
- Создать `capybara/scripts/capybara-mint-config.js` (имя зафиксировано здесь) с экспортом констант для браузера (UMD/global или plain `const` + script order — выбрать паттерн, совместимый с CDN ethers без bundler).
- Обязательные константы в **одном** файле рядом:
  - `CAPY_TOKEN_ADDRESS` — задеплоенный токен; default = текущий из HTML `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a`
  - `POLYGON_RPC_URL` — строка RPC (не `https://polygon-rpc.com/` как единственный боевой без оговорки; комментарий как в `.env.example`: Ankr/Alchemy; **не** коммитить API-ключ)
  - `POLYGON_TX_EXPLORER_BASE` — base URL tx links (`https://polygonscan.com/tx/`)
  - `TOKEN_DECIMALS` — `8` (как `CapybaraToken.decimals`)
  - `MINT_ABI` — минимум `mint(address,uint256)`; допускается расширение view (`decimals`/`symbol`/`owner`) для диагностики
  - опционально `POLYGON_CHAIN_ID` = `137`
- Файл **не** импортирует Hardhat / artifacts / `deploy.js`.
- HTML в этой story **можно** ещё не переключать на config (переключение — MINT-03); config должен быть загружаем отдельно и содержать полный SSOT.

## Acceptance Criteria
- [x] Файл `capybara/scripts/capybara-mint-config.js` существует
- [x] Все обязательные константы объявлены в одном модуле/зоне (адрес + RPC + explorer + decimals + ABI)
- [x] Нет секретов API-ключа в закоммиченном значении RPC (placeholder или публичный endpoint + комментарий «подставь ключ локально»)
- [x] Default `CAPY_TOKEN_ADDRESS` совпадает с текущим адресом в `capybara-mint-v2.html` (на момент старта story)
- [x] Нет `require("hardhat")` / чтения `artifacts/` в config-файле

## Вне scope
- Extract mint-логики (MINT-02)
- Правка HTML wire (MINT-03)
- MetaMask; изменение Solidity; правка `deploy.js` / `delpoy-family-token.js`
- Синхронизация с `CAPY_TOKEN_ADDRESS` в `capybara/.env` через runtime (браузер не читает `.env`)

## Точки в коде (ожидаемые)
- `capybara/scripts/capybara-mint-config.js` — **создать**
- Сверка: `capybara/scripts/capybara-mint-v2.html` L404–410 (текущие inline константы)
- Контракт: `capybara/contracts/CapybaraToken.sol` (`decimals` = 8, `mint`)

## Subtasks

### t01 — Scaffold `capybara-mint-config.js` + export pattern
- **Цель:** файл констант, доступный из следующего mint.js / HTML без bundler.
- **AC/DoD:**
  - [x] Файл создан под `capybara/scripts/capybara-mint-config.js`
  - [x] Зафиксирован способ экспорта (например `window.CapyMintConfig = { … }` или эквивалент для `<script src>` order)
  - [x] Короткий комментарий в шапке: «mint UI only; не Hardhat deploy»
- **Где:** `capybara/scripts/capybara-mint-config.js` (new)
- **Out:** mint-логика, HTML
- **Проверка:** `test -f capybara/scripts/capybara-mint-config.js`

### t02 — Константы адреса, RPC, explorer, decimals, chainId
- **Цель:** SSOT сетевых/контрактных скаляров в одном месте.
- **AC/DoD:**
  - [x] `CAPY_TOKEN_ADDRESS` = `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a` (или актуальный деплой, если оператор обновил до старта)
  - [x] `POLYGON_RPC_URL` объявлен рядом; **не** молчаливый боевой `polygon-rpc.com` без комментария о 401 / необходимости ключа (см. `.env.example`)
  - [x] `POLYGON_TX_EXPLORER_BASE`, `TOKEN_DECIMALS` (=8), опц. `POLYGON_CHAIN_ID` (=137)
- **Где:** тот же config-файл
- **Out:** вызов `mint`
- **Проверка:** визуальный review констант; grep в config нет `PRIVATE_KEY`

### t03 — `MINT_ABI` fragment
- **Цель:** ABI для `Contract` без Hardhat artifact.
- **AC/DoD:**
  - [x] Human-readable или JSON fragment с `mint(address,uint256)`
  - [x] (P1) Опционально view: `decimals()`, `symbol()`, `owner()` — если добавлены, задокументированы одной строкой в комментарии
- **Где:** `capybara-mint-config.js`
- **Out:** полный ABI из `artifacts/.../CapybaraToken.json`
- **Проверка:** ABI содержит `mint`

### t04 — Story smoke / acceptance notes
- **Цель:** зафиксировать готовность config к MINT-02.
- **AC/DoD:**
  - [x] Checklist story AC отмечен после review
  - [x] В story Status можно поднять до in_progress/Done только после t01–t03
- **Где:** этот файл (AC checkboxes)
- **Out:** HTML/mint.js

## Validation Gate
- [x] `test -f capybara/scripts/capybara-mint-config.js`
- [x] Review: адрес + RPC + explorer + decimals + ABI в одном файле; нет hardhat; нет API-ключа в git
**Validated:** PASS 2026-10-12T10:10:31Z · npm test 147 passing
