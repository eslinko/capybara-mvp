# STORY-SCR-CAPY-MINT-02 — Extract mint module (логика вне HTML)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-02-extract-mint-module`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T10:18:04Z) → [pipeline](../../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-02-extract-mint-module/) · pkg-000013 · gate PASS
- **Depends:** MINT-01
- **Blocks:** MINT-03
- **Gap:** [gap…](../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · G2, G3, G4, T4–T6
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Вся mint-логика сейчас в inline `<script>` HTML. Нужен отдельный структурированный JS: валидация → provider/wallet → `Contract(адрес из config).mint` → статус/ошибки. Без смешивания с Hardhat-деплоем.

## Scope
- Создать `capybara/scripts/capybara-mint.js`.
- Читать константы из `capybara-mint-config.js` (MINT-01), **не** дублировать адрес/RPC.
- Перенести поведение из текущего HTML (сохранить семантику):
  - валидация PK (`0x…`), `to` (42 chars), amount > 0
  - `JsonRpcProvider(POLYGON_RPC_URL)` + `Wallet(privateKey, provider)`
  - `Contract(CAPY_TOKEN_ADDRESS, MINT_ABI, wallet)`
  - `parseUnits(amount, TOKEN_DECIMALS)` → `mint(to, amountWei, { gasPrice })`
  - `tx.wait()`; ссылка explorer; mapping типичных ошибок (invalid key / insufficient funds / revert / invalid address)
- UI-hooks: функции, которые HTML сможет вызвать (напр. `runMint({…})`, `showStatus` callback или DOM ids как сейчас) — без обязательного framework.
- **Запрещено:** `require("hardhat")`, чтение artifacts, импорт/правка `deploy.js`, `delpoy-family-token.js`, `deploy-factory.js`.
- HTML wire (удаление inline) — **MINT-03**; в этой story модуль должен быть готов к подключению.

## Acceptance Criteria
- [x] `capybara/scripts/capybara-mint.js` существует и использует config-константы (адрес/RPC не захардкожены повторно в mint.js)
- [x] Путь вызова: `ethers.Contract(CAPY_TOKEN_ADDRESS, …).mint(…)` — без `contract.deploy`
- [x] Нет зависимостей на Hardhat / deploy-скрипты
- [x] Валидация + error mapping эквивалентны текущему HTML (или явно улучшены с комментарием)
- [x] Модуль экспортирует точку входа для form submit (имя зафиксировать в коде + одном комментарии)

## Вне scope
- Удаление inline из HTML (MINT-03)
- Смена auth на MetaMask (G7)
- Unit-тесты в mocha для браузерного файла (ручной smoke — gate MINT-03)
- Solidity / FamilyToken

## Точки в коде (ожидаемые)
- `capybara/scripts/capybara-mint.js` — **создать**
- `capybara/scripts/capybara-mint-config.js` — consume (MINT-01)
- Источник поведения: `capybara/scripts/capybara-mint-v2.html` L403–499
- **Не трогать:** `capybara/scripts/deploy.js`, `delpoy-family-token.js`

## Subtasks

### t01 — Scaffold `capybara-mint.js` + зависимость от config
- **Цель:** файл логики; загрузка после config в script order.
- **AC/DoD:**
  - [x] Файл создан
  - [x] Обращение к `CapyMintConfig` (или выбранному имени из MINT-01) для address/RPC/ABI/decimals/explorer
  - [x] Комментарий: «не смешивать с Hardhat deploy»
- **Где:** `capybara/scripts/capybara-mint.js` (new)
- **Out:** HTML edits
- **Проверка:** `test -f …/capybara-mint.js`; grep mint.js — нет второго hardcoded `0xFF5053…` (только через config)

### t02 — Validation helpers
- **Цель:** вынести проверки PK / to / amount из HTML.
- **AC/DoD:**
  - [x] Функции validate (или единый `validateMintForm`) возвращают ошибку RU-сообщениями как сейчас или лучше
  - [x] amount: число > 0; to: `0x` + length 42; PK: starts with `0x`
- **Где:** `capybara-mint.js`
- **Out:** on-chain call
- **Проверка:** code review ветвлений

### t03 — Provider, wallet, Contract by deployed address, mint + wait
- **Цель:** реальная доэммиссия по адресу из config.
- **AC/DoD:**
  - [x] `JsonRpcProvider(POLYGON_RPC_URL)`
  - [x] `Wallet(pk, provider)`
  - [x] `Contract(CAPY_TOKEN_ADDRESS, MINT_ABI, wallet)`
  - [x] `parseUnits(…, TOKEN_DECIMALS)` + `mint` + optional `gasPrice` gwei
  - [x] `await tx.wait()`; возврат `{ hash, receipt }` или эквивалент
- **Где:** `capybara-mint.js`
- **Out:** deploy bytecode; FamilyToken
- **Проверка:** grep — нет `.deploy(`; есть `.mint(`

### t04 — Status / error mapping API for UI
- **Цель:** HTML сможет показывать success/error без дублирования catch-логики.
- **AC/DoD:**
  - [x] Маппинг: invalid private key / insufficient funds / execution reverted / invalid address → RU тексты (как HTML L485–493)
  - [x] Публичная async entry: например `window.runCapyMint(formValues, uiCallbacks)` или bind к `#mintForm` из init
- **Где:** `capybara-mint.js`
- **Out:** CSS / разметка
- **Проверка:** entry point назван в комментарии шапки файла

### t05 — Boundary check vs deploy scripts
- **Цель:** подтвердить G3 / T5.
- **AC/DoD:**
  - [x] `git diff` / review: `deploy.js`, `delpoy-family-token.js`, `deploy-factory.js` **без** изменений
  - [x] mint.js не `require` hardhat
- **Где:** review
- **Out:** —
- **Проверка:** `git status` / diff на эти пути пуст по mint-работе

## Validation Gate
- [x] `test -f capybara/scripts/capybara-mint.js`
- [x] Review: Contract(address from config).mint; no hardhat; deploy scripts untouched
**Validated:** PASS 2026-10-12T10:18:04Z · npm test 147 passing
