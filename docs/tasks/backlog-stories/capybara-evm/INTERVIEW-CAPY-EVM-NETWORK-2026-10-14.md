# Interview SSOT — CAPY multi-EVM network portability

- **Дата:** 2026-10-14  
- **Тип:** product + tech interview (не execute)  
- **Epic:** [EPIC-SCR-CAPY-EVM.md](EPIC-SCR-CAPY-EVM.md)  
- **Триггер:** переключение `.env` на DogeOS Testnet (`CAPY_RPC_URL` + `CAPY_CHAIN_ID=6281971`); action 2 ушёл в медленный block-scan с WARN про `POLYGONSCAN_API_KEY`; в `.env` появились `NETWORK_SCANNER` / `SCANNER`, которые **код не читает**.

## Решения оператора

| # | Тема | Решение |
|---|------|---------|
| 1 | Роль `NETWORK_SCANNER` vs `SCANNER` | **A** — `NETWORK_SCANNER` = human explorer base; API отдельно; `SCANNER` → alias/deprecate |
| 2 | Стратегия fast reconcile на non-Polygon | **A** — guaranteed path = blockscan на сетях без известного драйвера; нейтральный WARN |
| 3 | Связь indexer chainid ↔ `CAPY_CHAIN_ID` | **A** — indexer chainid всегда = `CAPY_CHAIN_ID` (без отдельного override) |
| 4 | Rename `POLYGONSCAN_*` env | **A** — нейтральные `SCANNER_API_*` + aliases `POLYGONSCAN_*` |
| 5 | Branding сообщений (Polygon vs нейтрально) | **A** — нейтральный WARN про indexer / полный скан RPC |
| 6 | Mint HTML в scope эпика? | **A** — out of epic (Phase F / follow-up позже) |
| 7 | Критерий «лёгкий переход» (чек-лист env) | **A+B+C** — env switch + compile при 51/52 + USER-MANUAL runbook; не D |

> Зафиксировано оператором 2026-10-14. Рекомендации интервьюера совпали с ответами.

---

## Глоссарий (термины)

| Термин | Что это |
|--------|---------|
| **EVM-сеть** | Блокчейн, совместимый с Ethereum Virtual Machine (Polygon, DogeOS testnet, Hardhat local и т.д.). Один и тот же ABI ERC-20 работает через один RPC. |
| **RPC** (`CAPY_RPC_URL`) | HTTP(S) endpoint ноды: `eth_call`, блоки, логи Transfer. Уже работает на любой сети при верном URL + `CAPY_CHAIN_ID`. |
| **chainId** (`CAPY_CHAIN_ID`) | Числовой ID сети (137 = Polygon mainnet; 6281971 = DogeOS testnet в текущем `.env`). |
| **Block explorer (human)** | Сайт для людей: tx / address / token pages. Пример: [dogeos-testnet.l2scan.co](https://dogeos-testnet.l2scan.co/). |
| **Indexer / explorer API** | Программный API «список token transfers» без полного скана логов через RPC. Сейчас: `PolygonscanClient` → Etherscan V2 `tokentx`. |
| **Etherscan V2** | Унифицированный API `api.etherscan.io/v2/api?chainid=N`. Работает **только** для сетей, которые Etherscan поддерживает; DogeOS testnet туда обычно **не** входит. |
| **Blockscout-compatible API** | Семейство explorer API (часто `/api?module=account&action=tokentx`). L2Scan / некоторые DogeOS URL могут быть близки; нужна проверка совместимости ответа. |
| **Block-scan (fallback)** | Сверка action 2 через `queryTransfers` по RPC (логи контракта). Медленно на длинном периоде, но **сеть-агностично**. |
| **NETWORK_SCANNER / SCANNER** | Ключи в операторском `.env` (2026-10-14). В `packages/**` **не читаются** (verified grep). |
| **POLYGONSCAN_*** | Единственные scanner-env, которые читает [`config/build.js`](../../../packages/core/src/config/build.js): `API_KEY`, `API_BASE`, `CHAIN_ID` (дефолт base Etherscan V2, дефолт chain **137**). |

---

## Факты из кода (не обсуждаемо)

1. Provider на non-137 уже идёт через простой `JsonRpcProvider` ([`ProviderFactory.js`](../../../packages/core/src/ProviderFactory.js)) — поэтому RPC на DogeOS «гладко».
2. Action 2 без `POLYGONSCAN_API_KEY` → WARN + полный скан ([`DailyPaymentsAction.js`](../../../packages/core/src/actions/DailyPaymentsAction.js)).
3. Даже с ключом indexer по умолчанию шлёт `chainid=137`, если не задан `POLYGONSCAN_CHAIN_ID` — **не** наследует `CAPY_CHAIN_ID`.
4. HTML mint (`scripts/capybara-mint-config.js`) — отдельный Polygon-константный контур (Phase F).

---

## Q1 — Роль `NETWORK_SCANNER` vs `SCANNER`

### Зачем вопрос
В `.env` два URL explorer’а; код ни один не использует. Нужен один SSOT для «куда ссылаться / откуда API».

### Опции

| | Опция | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | Один ключ **`NETWORK_SCANNER`** = только human base URL (ссылки в логах/journal). API — отдельно (`POLYGONSCAN_API_BASE` / новое имя). `SCANNER` удалить или alias→`NETWORK_SCANNER`. | Ясное разделение UI vs API; совпадает с тем, что оператор уже положил в `NETWORK_SCANNER`. | Нужен второй ключ для fast API, если появится. |
| **B** | Один ключ = и human, и API base (угадывать path `/api`). | Меньше env. | L2Scan UI URL ≠ API URL; хрупко. |
| **C** | Оставить оба имени (`NETWORK_SCANNER` + `SCANNER`) с разной семантикой (human vs API). | Гибко. | Два SSOT, путаница (уже есть в `.env`). |
| **D** | Не вводить human URL в config; только документировать руками. | Ноль кода на ссылки. | Нет кликабельных explorer-ссылок из CLI; операторский intent `NETWORK_SCANNER=` игнорируется. |

### Рекомендация интервьюера
**A.** `NETWORK_SCANNER` = human explorer base; API отдельно.

### Решение оператора
**A** (2026-10-14)

---

## Q2 — Стратегия fast reconcile на non-Polygon (action 2)

### Зачем вопрос
«Быстрый» путь сегодня заточен под Etherscan V2 + Polygon. На DogeOS ключ Polygonscan бесполезен без совместимого API.

### Опции

| | Опция | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | **Только blockscan** на сетях без известного Etherscan/Blockscout драйвера; WARN нейтральный («indexer недоступен / не настроен»). | Гарантированно работает на любой EVM; минимум риска ложных API-вызовов. | Медленно на длинных периодах (как сейчас на DogeOS). |
| **B** | Etherscan V2, если `chainid` в списке Etherscan; иначе A. | Сохраняет текущий клиент для Polygon/ETH L2 из каталога Etherscan. | DogeOS всё равно → A; нужна таблица/проверка поддержки. |
| **C** | Добавить **Blockscout / L2Scan-compatible** адаптер (отдельный driver), если API отдаёт tokentx-подобный JSON. | Fast path на DogeOS при живом API. | Нужен spike/probe API; другой response shape возможен. |
| **D** | Pluggable drivers (`etherscan_v2` \| `blockscout` \| `none`) через env `SCANNER_DRIVER=…`. | Максимальная универсальность. | Больше дизайна/тестов; overkill, если сейчас 1–2 сети. |

### Рекомендация интервьюера
Для текущего DogeOS: **A как guaranteed path** + при желании скорости позже **C** (после ручного probe API). Не слать `chainid=6281971` на `api.etherscan.io` без подтверждения поддержки. **B** оставить для возврата на Polygon. **D** — только если оператор хочет сразу «любая сеть = один флаг драйвера».

### Решение оператора
**A** (2026-10-14) — blockscan как guaranteed path; Blockscout/L2Scan adapter (C) не в этом эпике

---

## Q3 — Связь indexer `chainid` и `CAPY_CHAIN_ID`

### Зачем вопрос
Сейчас `POLYGONSCAN_CHAIN_ID` дефолт **137**, независимо от `CAPY_CHAIN_ID=6281971`. Риск: ключ задан → запрос не в ту сеть.

### Опции

| | Опция | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | Indexer chainid **всегда** = `CAPY_CHAIN_ID`; отдельный override не нужен. | Один источник правды; нельзя «забыть» сменить scanner chain. | Редкий кейс: Etherscan map ≠ native chainId (маловероятно для наших сетей). |
| **B** | Default = `CAPY_CHAIN_ID`, но **override** `POLYGONSCAN_CHAIN_ID` / `SCANNER_API_CHAIN_ID` разрешён. | Гибкость для Etherscan multichain quirks. | Два числа в `.env` снова можно рассинхронить. |
| **C** | Оставить независимо (как сейчас). | Ноль сюрпризов для старых Polygon `.env` с явным 137. | Ловушка при смене сети (уже проявлена). |

### Рекомендация интервьюера
**A**, либо **B** если нужен escape hatch для Etherscan. Не **C**.

### Решение оператора
**A** (2026-10-14)

---

## Q4 — Rename env `POLYGONSCAN_*`

### Зачем вопрос
Имена врут на DogeOS («Polygon» в WARN при chain 6281971).

### Опции

| | Опция | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | Rename → нейтральные (`SCANNER_API_KEY`, `SCANNER_API_BASE`, …); `POLYGONSCAN_*` = deprecated aliases (оба читаются). | Честные имена; старые `.env` не ломаются. | Два имени временно. |
| **B** | Жёсткий rename без aliases. | Чистый SSOT. | Ломает существующие `POLYGONSCAN_API_KEY` у оператора. |
| **C** | Оставить `POLYGONSCAN_*` навсегда; только тексты WARN поправить (Q5). | Минимум churn. | Имена остаются Polygon-centric. |

### Рекомендация интервьюера
**A** (rename + aliases на 1–2 релиза / до явного cut).

### Решение оператора
**A** (2026-10-14)

---

## Q5 — Branding сообщений оператору

### Зачем вопрос
Строка `POLYGONSCAN_API_KEY не задан` на DogeOS вводит в заблуждение.

### Опции

| | Опция | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | Нейтрально: «Indexer API key не задан — сверка через полный скан RPC (медленно)». | Правда на любой сети. | Нужно обновить тесты, ожидающие старый текст. |
| **B** | Dual-label: «Scanner/Polygonscan API key…». | Привычно для Polygon-операторов. | Длиннее, всё ещё Polygon в тексте. |
| **C** | Сообщение зависит от `CAPY_CHAIN_ID` / driver. | Максимально точно. | Сложнее. |

### Рекомендация интервьюера
**A.**

### Решение оператора
**A** (2026-10-14)

---

## Q6 — Mint HTML (Phase F) в scope CAPY-EVM?

### Зачем вопрос
`capybara-mint-config.js` зашит под Polygon RPC/explorer. Эпик про CLI multi-EVM; HTML — другой контур (как TKN vs MINT).

### Опции

| | Опция | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | **Out of epic** — отдельный follow-up / Phase F story позже. | Фокус на action 2 + config CLI; меньше scope. | Browser mint на DogeOS останется ручным. |
| **B** | Включить follow-up story EVM-07 (mint config from env / network profile). | Полное покрытие «любая сеть» и UI. | Раздувает H; смешивает CLI и static HTML. |

### Рекомендация интервьюера
**A** (out of epic), явно в EPIC «Вне scope».

### Решение оператора
**A** (2026-10-14) — out of epic

---

## Q7 — Критерий «лёгкий переход» на новую EVM-сеть

### Зачем вопрос
Acceptance эпика: оператор меняет сеть **без правки кода**.

### Опции (можно комбинировать)

| | Опция | Содержание чек-листа |
|---|--------|----------------------|
| **A** | Minimal env | Смена: `CAPY_RPC_URL`, `CAPY_CHAIN_ID`, `CAPY_TOKEN_ADDRESS`, кошельки/deployer; explorer URL (после Q1); опц. API key/base. Без правок JS. |
| **B** | + compile | Если actions 51/52: `cd capybara && npm run compile` при отсутствии artifacts (уже есть hardhat в capybara). |
| **C** | + docs runbook | Один раздел USER-MANUAL «Switch network» с примером DogeOS testnet ↔ Polygon. |
| **D** | Требовать zero WARN на action 2 | Значит обязателен fast indexer на каждой сети (жёстко; противоречит Q2=A). |

### Рекомендация интервьюера
**A + B + C.** Не **D** как hard gate (достаточно корректного slow path + честного WARN).

### Решение оператора
**A+B+C** (2026-10-14) — env + compile при 51/52 + runbook; не D

---

## Согласованный пакет (locked 2026-10-14)

Q1 **A** · Q2 **A** · Q3 **A** · Q4 **A** · Q5 **A** · Q6 **A** · Q7 **A+B+C**

Исполнение кода — волна EVM-01→06 по [EPIC-SCR-CAPY-EVM.md](EPIC-SCR-CAPY-EVM.md); не стартовать без явной команды оператора на implement.
