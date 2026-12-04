# Gap-анализ: CAPY mint UI → реальная доэммиссия на задеплоенном контракте

- **Тип:** gap analysis only · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата:** 2026-10-12
- **Режим:** только анализ. **Не** правки HTML/JS/Solidity, **не** рефакторинг deploy-скриптов, **не** коммиты.
- **Материал оператора:** [`scripts/capybara-mint-v2.html`](../../scripts/capybara-mint-v2.html), [`scripts/delpoy-family-token.js`](../../scripts/delpoy-family-token.js); для трассировки роли деплоя CAPY дополнительно прочитан [`scripts/deploy.js`](../../scripts/deploy.js) и [`contracts/CapybaraToken.sol`](../../contracts/CapybaraToken.sol).

---

## 1. Цель документа

Зафиксировать **стартовое** и **целевое** состояние контура «доэммиссия $CAPY с фронта» и таблицу gaps. Целевое состояние задано оператором:

1. Фронт остаётся и делает **реальную** on-chain доэммиссию.
2. Адрес контракта токена — в **удобной константе** (единый SSOT для UI/логики).
3. Вся скрипт-логика **чётко структурирована** и вынесена в **отдельный `.js`**.
4. **Не смешивать** с скриптом деплоя.
5. Брать по адресу **уже задеплоенный** контракт и вызывать его `mint` (доэммиссию).

---

## 2. Разведение имён (факт, не путать)

| Артефакт | Что делает по коду | Связь с доэммиссией $CAPY |
|----------|--------------------|---------------------------|
| [`scripts/capybara-mint-v2.html`](../../scripts/capybara-mint-v2.html) | Браузерный UI + inline ethers: `Contract(CONTRACT_ADDRESS).mint(to, amount)` | **Прямая:** вызывает `mint` на адресе, захардкоженном как $CAPY |
| [`scripts/deploy.js`](../../scripts/deploy.js) | Деплой **нового** `CapybaraToken` через Web3 + Hardhat artifact | **Деплой**, не mint UI; печатает новый адрес после deploy |
| [`scripts/delpoy-family-token.js`](../../scripts/delpoy-family-token.js) | Hardhat: `CapybaraFactory.createFamilyToken` → контракт **FamilyToken**; читает `process.env.CAPYBARA_CONTRACT` как уже существующий CAPY | **Не** деплой CAPY и **не** доэммиссия CAPY; создаёт семейный токен |
| [`contracts/CapybaraToken.sol`](../../contracts/CapybaraToken.sol) | ERC20 CAPY; `mint(to, amount)` — `onlyOwner whenNotPaused`, decimals 8 | Целевой on-chain метод доэммиссии |
| [`contracts/FamilyToken.sol`](../../contracts/FamilyToken.sol) | Отдельный ERC20 семьи; свой `mint` | Другой контракт; не цель этого gap |

**Вывод:** указанный оператором `delpoy-family-token.js` по факту кода **не** является скриптом деплоя CAPY. Реальный деплой CAPY — `deploy.js`. Целевая доэммиссия $CAPY совпадает с тем, что уже пытается делать HTML: `CapybaraToken.mint`.

---

## 3. Стартовое состояние (verified)

### 3.1 Mint-фронт [`capybara-mint-v2.html`](../../scripts/capybara-mint-v2.html)

| Факт | Где в файле |
|------|-------------|
| Статический HTML + CSS в одном файле; UI «$CAPY Token Mint» | весь файл; заголовок ~L356 |
| ethers **6.10.0** с CDN | L7 |
| Адрес контракта в **info-box** (отображение): `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a` | L361–363 |
| Тот же адрес повторён как `const CONTRACT_ADDRESS = "..."` | L404 |
| RPC: `https://polygon-rpc.com/`; explorer: `https://polygonscan.com/tx/` | L405–406 |
| ABI — одна human-readable строка `mint(address,uint256)` (без `owner`/`decimals`/`paused`) | L408–410 |
| Signer: **приватный ключ** из `<textarea id="privateKey">` → `ethers.Wallet(privateKey, provider)` | L368–370, L427, L454–456 |
| Сумма: `ethers.parseUnits(amount, 8)` → `contract.mint(to, amountWei, { gasPrice })` | L460–464 |
| Вся логика (валидация, status UI, mint, error mapping) — **inline `<script>`** в HTML | L403–499 |
| Нет отдельного `.js` рядом с HTML для mint | `scripts/`: только этот HTML + deploy/check Hardhat-скрипты |
| Нет импорта/чтения `CAPY_TOKEN_ADDRESS` из env (браузер не видит `capybara/.env`) | HTML не ссылается на env |
| Нет readback `owner()` / `decimals()` / `name()` перед mint | ABI и flow не содержат view-вызовов |

### 3.2 Адрес $CAPY в других местах репозитория (контекст SSOT)

| Место | Значение / ключ |
|-------|-----------------|
| HTML константа + UI | `0xFF5053F2…EF5a` (дубль) |
| [`capybara/.env`](../../.env) (локально, не для commit) | `CAPY_TOKEN_ADDRESS=0xFF5053F2…EF5a` — **совпадает** с HTML |
| [`capybara/.env.example`](../../.env.example) | `CAPY_TOKEN_ADDRESS=0x000…000` (placeholder) |
| [`scripts/check-balance.js`](../../scripts/check-balance.js) | Hardcoded тот же `0xFF5053F2…EF5a` |
| Deploy Hardhat-скрипты factory/family | `process.env.CAPYBARA_CONTRACT` (другое имя ключа) |

Факт: для операторского CLI SSOT адреса — `CAPY_TOKEN_ADDRESS` в env ([`packages/core/src/config/build.js`](../../packages/core/src/config/build.js)). Mint-HTML **не** подключён к этому SSOT; держит собственную копию строки.

### 3.3 Контракт доэммиссии

[`CapybaraToken.mint`](../../contracts/CapybaraToken.sol) (L37–41): только owner, не на паузе, `to != 0`, `amount > 0`, затем `_mint` + `TokensMinted`.

Начальная эмиссия в конструкторе (`INITIAL_SUPPLY`) — **не** то, что делает фронт; фронт вызывает именно последующий `mint` (доэммиссия).

### 3.4 Что уже «реально» vs что костыльно

| Аспект | Старт |
|--------|-------|
| On-chain вызов | Уже **реальный** `mint` через JsonRpcProvider + Wallet (не mock), если PK = owner и RPC доступен |
| Структура | Логика смешана с разметкой; константы адреса/RPC/ABI внутри HTML |
| Отделение от deploy | Физически отдельный файл от `deploy.js` / `delpoy-family-token.js`, но **нет** явной границы модуля «mint-only»; соседство в `scripts/` с deploy-скриптами |
| Привязка к задеплоенному | По захардкоженному адресу; **нет** шага «взять адрес из единого конфига / проверить, что код по адресу — ожидаемый CAPY» |

---

## 4. Целевое состояние (оператор)

| # | Требование | Смысл |
|---|------------|--------|
| T1 | Фронт остаётся | HTML-страница mint UI сохраняется как поверхность оператора |
| T2 | Реальная доэммиссия | Submit → tx `CapybaraToken.mint` на живой сети (Polygon), не dry-run |
| T3 | Адрес в удобной константе | Один SSOT адреса задеплоенного токена (удобно менять); UI читает/показывает его, без расхождения «строка в HTML ≠ строка в JS» |
| T4 | Логика в отдельном `.js` | Валидация, provider/wallet/contract, `mint`, обработка ошибок — вне HTML; HTML = разметка + подключение скрипта |
| T5 | Не смешивать с деплоем | Отдельный mint-модуль; **не** вшивать mint в `deploy.js` / `delpoy-family-token.js` и наоборот |
| T6 | Контракт по адресу | `ethers.Contract(DEPLOYED_ADDRESS, abi, signer)` → вызов `mint` уже существующего деплоя (не `contract.deploy`) |

Целевой поток (логический):

```text
[константа CAPY_TOKEN_ADDRESS]
        → mint.js (provider, wallet, Contract)
        → CapybaraToken.mint(to, amount)
        ← receipt / explorer link
[HTML UI] ←→ mint.js (события формы / status)
```

---

## 5. Gap-таблица

| ID | Стартовое | Целевое | Gap | Implied work (позже, не в этом отчёте) |
|----|-----------|---------|-----|----------------------------------------|
| G1 | Адрес дублируется: UI `<code>` + `CONTRACT_ADDRESS` | Одна удобная константа SSOT | Дубль и риск рассинхрона | Вынести адрес в одну константу в mint `.js`; HTML отображает из неё (или один data-атрибут) |
| G2 | Вся логика inline в HTML | Отдельный структурированный `.js` | Нет файла mint-логики | Создать e.g. `scripts/capybara-mint.js` (имя — на этапе реализации); HTML подключает `<script src=…>` |
| G3 | Mint-файл лежит рядом с Hardhat deploy, но без явного модуля границ | Явно не смешивать с деплоем | Граница есть по файлам, нет по структуре модуля | Не трогать `deploy.js` / `delpoy-family-token.js` при выносе mint; не импортировать Hardhat/artifacts в mint UI |
| G4 | Привязка только hardcoded string; нет проверки «это тот контракт» | Брать задеплоенный адрес и вызывать его `mint` | Адрес есть, но нет контрактного readback / единого конфига с CLI | Константа = адрес из операторского SSOT (`CAPY_TOKEN_ADDRESS`); опционально view `decimals`/`symbol`/`owner` перед mint |
| G5 | ABI минимальный (одна функция) | Достаточно для реального `mint` | Частично OK для T2; слабо для диагностики | Расширить ABI view-методами при желании; не обязательно для минимального T2 |
| G6 | RPC `polygon-rpc.com` в HTML | Рабочий RPC для реальных tx | В `.env.example` зафиксировано, что публичный polygon-rpc **больше не работает** (401); mint-HTML всё ещё на нём | Заменить RPC в mint-константах на рабочий endpoint (тот же класс, что `CAPY_RPC_URL`) |
| G7 | PK в textarea браузера | Не запрещено оператором для локального инструмента | Security smell (факт старта); не блокирует T1–T6 сами по себе | Вне scope, пока оператор не попросит MetaMask/WalletConnect |
| G8 | Имя/роль `delpoy-family-token.js` легко спутать с «деплой CAPY» | Понятная карта артефактов | Документационный gap (закрыт этим отчётом) | Не использовать family-token скрипт как источник mint CAPY |

**Статус относительно T2 (реальный mint):** код HTML **уже** шлёт on-chain `mint`. Gaps G1–G4, G6 — про структуру, SSOT адреса, RPC и отделение модуля; не про «заменить mock на real».

---

## 6. Out of scope (этот документ)

- Реализация extract JS / правка HTML.
- Рефакторинг или переименование `delpoy-family-token.js`.
- Миграция на MetaMask / отказ от ввода PK.
- Хостинг HTML, CI, тесты mint UI.
- Доэммиссия **FamilyToken** / NFT `mintAdditional`.
- Изменение Solidity.

---

## 7. Verified / Not found (`analysis.mdc`)

| Утверждение | Статус |
|-------------|--------|
| HTML вызывает `mint` с decimals 8 на hardcoded Polygon-адресе | Verified — `capybara-mint-v2.html` |
| `CapybaraToken.sol` имеет `mint` onlyOwner | Verified |
| `delpoy-family-token.js` деплоит CAPY | **Not found** — создаёт FamilyToken через factory |
| `deploy.js` деплоит `CapybaraToken` | Verified |
| Отдельный mint `.js` рядом с HTML | **Not found** |
| Mint UI читает `CAPY_TOKEN_ADDRESS` из env | **Not found** |
| Mint UI смешан в одном файле с `deploy.js` | **Not found** (разные файлы); соседство в `scripts/` — факт |
| `CAPY_TOKEN_ADDRESS` в локальном `.env` совпадает с адресом в HTML | Verified (локальный `.env`; не коммитить) |

---

## 8. Вердикт

**Целевое состояние не достигнуто** по структуре (G1–G4) и по рабочему RPC (G6), при том что **механизм реальной доэммиссии** в HTML уже заложен (прямой `Contract.mint`).

Ближайший путь к цели (только description, не execute): сохранить HTML UI → вынести логику в отдельный mint `.js` с **одной** константой адреса задеплоенного `CapybaraToken` (+ RPC) → оставить deploy/family-token скрипты нетронутыми → вызывать `mint` по этому адресу.
