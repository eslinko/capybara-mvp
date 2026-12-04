# План переноса Capybara: `scripts/` → `capybara/` (единое приложение)

- **Тип:** architecture + migration plan · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата:** 2026-07-07
- **Статус:** draft для согласования перед execute
- **Цель:** вынести весь capybara-specific код и инфраструктуру в `capybara/`, чтобы пакет стал **бекендом единого приложения** (Node.js API + Vue 3 фронт), с перспективой **MongoDB**, при сохранении **CLI как сейчас** (`CAPYBARA_ACTION=… node …`).

---

## 0. Executive summary

| Что есть сейчас | Куда идём |
|-----------------|-----------|
| Код: `scripts/lib/capybara/` (22 файла) | `capybara/packages/core/` |
| CLI: `scripts/capybara.js` | `capybara/cli/capybara.js` + **тонкий shim** `scripts/capybara.js` |
| Конфиг: `scripts/capybara.env` | `capybara/.env` (или `capybara/capybara.env` — см. §4.3) |
| Журнал: `scripts/logs/capybara/` | `capybara/logs/` |
| Доки: `scripts/docs/capybara/` + analysis в `scripts/docs/analysis/` | `capybara/docs/` |
| Тесты: `scripts/tests/unit/capybara/` (13 файлов, **113 passing**) | `capybara/tests/unit/` |
| UI-эпик (CAPYUI) в `capybara/docs/tasks/` | Реализация **внутри** `capybara/` (`web/` + `server/`), не отдельный `capybara-ui/` |
| Зависимости от `scripts/lib/utils/*` (3 модуля) | Вендоринг в `capybara/packages/core/lib/infrastructure/` |
| `ethers` через корневой `hardhat-project` | Явная зависимость в `capybara/package.json` |

**Принцип миграции:** сначала **физический перенос без смены поведения** (CLI + 113 тестов зелёные), затем **HTTP-слой**, затем **Vue**, затем **MongoDB** — каждый этап с отдельным quality gate.

---

## 1. Уровень 1 — фазы и вехи

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ ФАЗА 0  Инвентаризация и границы пакета                          [1–2 дня] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ФАЗА 1  Физический перенос core + CLI-compat                     [3–5 дней] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ФАЗА 2  Standalone package (свой package.json, CI, docs paths)   [2–3 дня] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ФАЗА 3  Node HTTP backend (Express/Fastify) + API контракт       [5–8 дней] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ФАЗА 4  Vue 3 frontend (Vite) — журнал + actions runner        [8–12 дней] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ФАЗА 5  MongoDB (журнал, метаданные, multi-family)              [5–10 дней] │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Quality gates (обязательны между фазами)

| После фазы | Критерий «готово» |
|------------|-------------------|
| **1** | `CAPYBARA_ACTION=0 node scripts/capybara.js` работает; `npx mocha capybara/tests/unit/**/*.test.js` → 113 passing; журнал пишется в новый путь |
| **2** | `cd capybara && npm test` без зависимости от `scripts/lib/capybara`; корневой `npm test` scripts не ломается (или capybara test вынесен в отдельный script) |
| **3** | `curl /api/health`, `GET /api/logs` (readonly); `POST /api/actions/:n` только в `CAPYBARA_UI_MODE=local` |
| **4** | Собранный `web/dist` отдаётся сервером; CAPYUI-00/01/02 acceptance |
| **5** | Dual-read NDJSON+Mongo; запись в Mongo primary; миграция истории |

---

## 2. Уровень 2 — инвентарь (verified по коду)

### 2.1 Capybara-specific (переносим целиком)

**Источник:** `scripts/lib/capybara/` — 22 файла.

```
scripts/lib/capybara/
  CapybaraRouter.js
  CapyToken.js
  ProviderFactory.js
  WalletRegistry.js
  runtimeContext.js
  env-path.js
  erc20-minimal-abi.js
  logQueryChunks.js
  config/build.js
  config/index.js
  actions/index.js
  actions/SweepToParentAction.js
  actions/DailyPaymentsAction.js
  actions/ChargeToPoolAction.js
  charge-pool/splitAllocation.js
  daily-payments/*.js          (8 файлов)
  indexer/PolygonscanClient.js
```

**Точка входа CLI:** [`scripts/capybara.js`](../../../scripts/capybara.js) — `require('./lib/utils/Logger')`, `require('./lib/capybara/CapybaraRouter')`.

**Публичный API core (реюз для server):**

```javascript
// CapybaraRouter.js:54-68
async route(action) → { ok, action, ... }
```

ActionsManager читает параметры из **`process.env`** ([`actions/index.js:51-79`](../../../scripts/lib/capybara/actions/index.js)) — критический шов для веба (§6.1).

### 2.2 Shared infrastructure (переносим копией, deploy остаётся на своих)

Capybara **require**-ит из `scripts/lib/utils/`:

| Модуль | Используют в capybara | Также используют в deploy |
|--------|----------------------|---------------------------|
| [`Logger.js`](../../../scripts/lib/utils/Logger.js) | `CapybaraRouter` | deploy_full, везде |
| [`RateLimitHelpers.js`](../../../scripts/lib/utils/RateLimitHelpers.js) | actions 1/2/3, `CapyToken` | `ContractManager`, `InviteActions` |
| [`RpcProviderManager.js`](../../../scripts/lib/utils/RpcProviderManager.js) | `ProviderFactory` | `deploy_full.js:188` |

**Решение:** скопировать 3 файла в `capybara/packages/core/lib/infrastructure/` и обновить `require`-пути. Deploy **не трогаем** — у него остаются свои копии в `scripts/lib/utils/`. Дублирование осознанное (стабильные утилиты, нет cross-package coupling с Hardhat).

> Альтернатива (отложить): npm workspace `@dogestonia/rpc-utils` — только если дублирование станет проблемой.

### 2.3 Конфиг и пути (SSOT сегодня)

| Артеfact | Текущий путь (verified) | Проблема после move |
|----------|-------------------------|---------------------|
| Env file | [`env-path.js`](../../../scripts/lib/capybara/env-path.js): `path.join(__dirname,'..','..','capybara.env')` → `scripts/capybara.env` | Нужен новый anchor |
| Журнал prod | [`ndjsonLogReader.js:6`](../../../scripts/lib/capybara/daily-payments/ndjsonLogReader.js): `…/scripts/logs/capybara` | 3× `..` от daily-payments |
| Журнал mock | `logs/capybara/mock/` | то же |
| Пример env | `scripts/capybara.env.example` | move |
| Доки runtime | `scripts/docs/capybara/` (ARCHITECTURE, USER-MANUAL, LOGGING) | move + обновить ссылки |

### 2.4 Тесты

`scripts/tests/unit/capybara/` — **13 файлов**, включая `hardhat-isolation.test.js` (проверка, что capybara не тянет hardhat).

Запуск сегодня ([`ARCHITECTURE.md`](../../../scripts/docs/capybara/ARCHITECTURE.md) §10):

```bash
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```

Корневой [`package.json`](../../../package.json): `"test:unit": "mocha scripts/tests/unit/**/*.test.js"` — capybara-тесты входят в общий прогон.

### 2.5 Что уже есть в `capybara/` (не код)

Папка [`capybara/`](../../) — **181 файл**, преимущественно:

- `docs/tasks/epics/EPIC-SCR-01-capybara/` — завершённый CLI-эпик
- `docs/tasks/backlog-stories/capybara-ui/` — EPIC-SCR-CAPYUI (Vue UI)
- `docs/tasks/backlog-stories/UX/mockups/` — дизайн-система, мокапы
- `docs/tech-notes.md` — avatars через env, задел под DB

**Кода и package.json в `capybara/` пока нет** — только документация и task backlog.

### 2.6 Вне scope переноса (остаётся в `scripts/`)

- `deploy_full.js`, Hardhat, контракты, Amanita/e2e
- `scripts/docs/tasks/` builder queue для scripts-проекта
- `scripts/docs/analysis/*capy*` — **архивировать/перелинковать** в `capybara/docs/analysis/`, не удалять историю
- `scripts/.env` (deploy secrets) — **никогда** не смешивать с capybara env

---

## 3. Уровень 2 — целевая структура monorepo-пакета

```
capybara/
  package.json                 # workspaces: core, server, web
  .env.example                 # бывший capybara.env.example
  .env                         # локально, gitignore (секреты)
  cli/
    capybara.js                # основной CLI entry
  packages/
    core/                      # бывший scripts/lib/capybara + infrastructure
      package.json             # name: @capybara/core, main: src/index.js
      src/
        CapybaraRouter.js
        actions/
        daily-payments/
        charge-pool/
        indexer/
        config/
        lib/infrastructure/    # Logger, RateLimitHelpers, RpcProviderManager (copy)
        env-path.js            # anchor → capybara/.env
        index.js               # exports: CapybaraRouter, types/helpers
    server/                    # HTTP backend
      package.json             # name: @capybara/server
      src/
        index.js               # bootstrap
        app.js                 # express app factory
        config.js              # CAPYBARA_UI_MODE, paths, mongo uri
        routes/
          health.js
          logs.js
          actions.js           # local-only
        services/
          logReaderService.js  # NDJSON parse + filter (CAPYUI-01)
          actionRunnerService.js
        middleware/
          localOnly.js
    web/                       # Vue 3 + Vite (latest stable)
      package.json
      vite.config.js
      src/
        App.vue
        views/
        components/
        api/                   # fetch wrappers
  logs/                        # prod + mock NDJSON (gitignore содержимое)
  tests/
    unit/                      # бывшие scripts/tests/unit/capybara
    .mocharc.json
  docs/
    capybara/                  # ARCHITECTURE, USER-MANUAL, LOGGING (move)
    analysis/                  # этот документ + interview + audits
    tasks/                     # уже есть (CAPYUI, UX)
```

**Совместимость CLI (shim в scripts/):**

```javascript
// scripts/capybara.js — после миграции, ~5 строк
'use strict';
require('../capybara/cli/capybara.js');
```

Оператор продолжает:

```bash
CAPYBARA_ACTION=2 CAPYBARA_WALLET=bastian node scripts/capybara.js
```

Дополнительно (опционально):

```bash
cd capybara && npm run cli -- --action 2 --wallet bastian
# или npx capybara (bin в package.json)
```

---

## 4. Уровень 3 — ФАЗА 1: физический перенос (детали)

### 4.1 Epic M1 — Scaffold `capybara/package.json`

**Задачи:**

1. Создать `capybara/package.json` с workspaces `packages/*`.
2. Зависимости **core** (verified needs from code):
   - `ethers` (^6.x, как в корне)
   - `dotenv` (если используется в config/index — проверить при move)
3. DevDependencies: `mocha`, `sinon`, `chai` (как в корневом package.json).
4. Scripts:
   - `"test": "mocha tests/unit/**/*.test.js --config tests/.mocharc.json"`
   - `"cli": "node cli/capybara.js"`

**Файлы:** новые `capybara/package.json`, `capybara/packages/core/package.json`.

### 4.2 Epic M2 — Move core sources

| From | To |
|------|-----|
| `scripts/lib/capybara/**` | `capybara/packages/core/src/**` |
| `scripts/lib/utils/Logger.js` | `capybara/packages/core/src/lib/infrastructure/Logger.js` |
| `scripts/lib/utils/RateLimitHelpers.js` | `…/RateLimitHelpers.js` |
| `scripts/lib/utils/RpcProviderManager.js` | `…/RpcProviderManager.js` |

**Change propagation (require paths):**

| File | Было | Станет |
|------|------|--------|
| `CapybaraRouter.js` | `../utils/Logger` | `./lib/infrastructure/Logger` |
| `CapyToken.js` | `../utils/RateLimitHelpers` | `./lib/infrastructure/RateLimitHelpers` |
| `ProviderFactory.js` | `../utils/RpcProviderManager` | `./lib/infrastructure/RpcProviderManager` |
| `actions/*.js` | `../../utils/RateLimitHelpers` | `../lib/infrastructure/RateLimitHelpers` |

**Gate:** grep по `packages/core` — ноль `require('...scripts/...)`.

### 4.3 Epic M3 — Paths SSOT (env + logs)

**Env path** — заменить [`env-path.js`](../../../scripts/lib/capybara/env-path.js):

```javascript
// capybara/packages/core/src/env-path.js
const path = require('path');
// anchor: capybara/packages/core/src → подняться к capybara/
const CAPYBARA_ROOT = path.join(__dirname, '..', '..', '..');
const CAPYBARA_DOTENV_PATH = path.join(CAPYBARA_ROOT, '.env');
// fallback для переходного периода:
// process.env.CAPYBARA_ENV_PATH ?? default
module.exports = { CAPYBARA_ROOT, CAPYBARA_DOTENV_PATH };
```

**Переходный период (рекомендация):** shim читает `capybara/.env`, но если не найден — fallback на `scripts/capybara.env` с **warn** в лог. Удалить fallback через 1 sprint.

**Log dir** — заменить hardcode в `ndjsonLogReader.js`:

```javascript
const { CAPYBARA_ROOT } = require('../env-path');
const DEFAULT_LOG_DIR = path.join(CAPYBARA_ROOT, 'logs');
```

Mock: `logs/mock/`.

**Миграция данных:**

```bash
mv scripts/logs/capybara/* capybara/logs/
mv scripts/capybara.env capybara/.env        # оператор вручную
cp scripts/capybara.env.example capybara/.env.example
```

### 4.4 Epic M4 — Move tests + fix imports

| From | To |
|------|-----|
| `scripts/tests/unit/capybara/*.test.js` | `capybara/tests/unit/` |
| `scripts/tests/.mocharc.json` | `capybara/tests/.mocharc.json` (копия или extends) |

Обновить все `require('../../../lib/capybara/...')` → `require('../../packages/core/src/...')` или через `@capybara/core` alias.

**Gate:** 113 passing локально в `capybara/`.

### 4.5 Epic M5 — CLI + backward-compatible shim

1. `capybara/cli/capybara.js` — содержимое текущего `scripts/capybara.js` с обновлёнными require.
2. `scripts/capybara.js` — one-liner re-export (§3).
3. Обновить [`USER-MANUAL.md`](../../../scripts/docs/capybara/USER-MANUAL.md): пути env/logs, команда та же.

### 4.6 Epic M6 — Docs move

| From | To |
|------|-----|
| `scripts/docs/capybara/*` | `capybara/docs/capybara/` |
| `scripts/docs/analysis/*capy*` | `capybara/docs/analysis/` |
| `scripts/docs/analysis/interview-capybara-ui-*.md` | `capybara/docs/analysis/` |

Обновить все `file:` / relative links в ARCHITECTURE.md.

### 4.7 Epic M7 — Deprecate old locations

После gate:

- `scripts/lib/capybara/` → удалить (или оставить `README.md` «moved to capybara/» на 1 релиз)
- Корневой `package.json`: добавить `"test:capybara": "cd capybara && npm test"`; убрать capybara из общего unit glob **или** оставить shim path

**Риск:** CI/builder scripts ссылаются на `scripts/lib/capybara` — grep перед delete:

```bash
rg 'lib/capybara|scripts/capybara' --glob '!node_modules'
```

---

## 5. Уровень 3 — ФАЗА 2: Standalone package

### 5.1 `@capybara/core` public exports

`packages/core/src/index.js`:

```javascript
module.exports = {
  CapybaraRouter: require('./CapybaraRouter'),
  // helpers for server (readonly):
  readLastLogDate: require('./daily-payments/ndjsonLogReader').readLastLogDate,
  // ...
};
```

### 5.2 Рефакторинг S1 — параметры действий (до HTTP, желательно в конце Ф2)

**Проблема (verified):** [`actions/index.js`](../../../scripts/lib/capybara/actions/index.js) читает `process.env.CAPYBARA_*` напрямую.

**Решение:** ввести `ActionContext` / явные params:

```javascript
// CapybaraRouter.route(action, params?)
async route(action, params = {}) {
  return this.actionsManager.executeAction(action, params);
}

// actions/index.js
async action2DailyPayments(params) {
  const walletName = params.wallet ?? process.env.CAPYBARA_WALLET;
  // ...
}
```

CLI выставляет env **или** передаёт params object — обратная совместимость.

**Файлы:** `CapybaraRouter.js`, `actions/index.js`, тесты router + integration smoke.

### 5.3 Рефакторинг S2 — confirmPayment для web

**Verified:** [`confirmPayment.js`](../../../scripts/lib/capybara/daily-payments/confirmPayment.js) принимает `{ confirmFn, isTty }`.

Server в local-mode инжектит:

```javascript
confirmFn: async (question) => { /* ждём POST /api/actions/confirm */ }
```

CLI без изменений (TTY readline).

---

## 6. Уровень 3 — ФАЗА 3: HTTP backend

### 6.1 Стек

| Компонент | Выбор | Обоснование |
|-----------|-------|-------------|
| Runtime | Node 20 LTS | как spa-app deploy patterns |
| HTTP | Express 4.x | простота, CAPYUI interview; Fastify — опционально |
| Static | `express.static('web/dist')` | одно приложение (Q3 interview) |
| CORS | dev-only localhost | prod same-origin |

### 6.2 Режимы (`CAPYBARA_UI_MODE`)

Из [`interview-capybara-ui-2026-07-02.md`](../../../scripts/docs/analysis/interview-capybara-ui-2026-07-02.md):

| Режим | Routes | Secrets |
|-------|--------|---------|
| `readonly` | `GET /api/health`, `GET /api/logs` | **нет** `.env` с ключами; только path к logs |
| `local` | + `POST /api/actions/:n`, confirm flow | полный `capybara/.env` |

**Безопасность:** в readonly-сборке файл `routes/actions.js` **не монтируется** (не feature flag — отсутствие роутера).

### 6.3 API contract (v1)

```
GET  /api/health
  → { mode: 'mock'|'gfl_reality', chainId, tokenAddress, uiMode, wallets[] }
  readonly: без обращения к private keys для actions

GET  /api/logs?wallet=&type=&from=&to=&mode=prod|mock&sort=&page=&limit=
  → { items: LedgerRow[], total, page }

POST /api/actions/:action          [local only]
  body: { wallet, amount, from, to, split }
  → { status: 'needs_confirm', confirmToken, summary }
  → или { status: 'completed', result }

POST /api/actions/confirm          [local only]
  body: { confirmToken, typedAmount }
  → { status: 'completed', result, txHash? }
```

### 6.4 Log reader (CAPYUI-01)

**Verified constraint:** NDJSON читается целиком ([LOGGING.md](../../../scripts/docs/capybara/LOGGING.md) B3).

Server:

- постраничное чтение с конца файла (tail-first для UI)
- фильтры: type, wallet, period, mode (prod/mock), txHash, batch_id
- raw amounts → human через decimals из health (или кэш)

### 6.5 Action runner (CAPYUI-02)

1. Validate params (mirror CLI validation from `capybara.js`).
2. `new CapybaraRouter()` → `route(n, params)`.
3. Stream logs via SSE optional (v2).

---

## 7. Уровень 3 — ФАЗА 4: Vue 3 frontend

### 7.1 Stack (latest stable)

| Tool | Version policy |
|------|----------------|
| Vue | 3.5+ (Composition API, `<script setup>`) |
| Vite | 6.x (как spa-app pattern) |
| Router | vue-router 4 |
| State | Pinia (опционально; для filters/query state) |
| UI | design tokens из `docs/tasks/backlog-stories/UX/mockup-00-*` |

Reference: [`spa-app/package.json`](../../../spa-app/package.json) — `"type": "module"`, vite scripts.

### 7.2 Views (из CAPYUI backlog)

| View | Story | Функция |
|------|-------|---------|
| AppShell | CAPYUI-00 | nav, mode badge (mock/gfl), mascot |
| LogViewer | CAPYUI-01 | таблица, фильтры, сортировка |
| ActionsRunner | CAPYUI-02 | forms 0/1/2/3, confirm modal (re-type amount) |

### 7.3 Dev workflow

```bash
# terminal 1
cd capybara/packages/server && CAPYBARA_UI_MODE=local npm run dev

# terminal 2
cd capybara/packages/web && npm run dev   # vite proxy → :3000
```

Prod build:

```bash
cd capybara/packages/web && npm run build
cd capybara/packages/server && npm start   # serves web/dist + API
```

---

## 8. Уровень 3 — ФАЗА 5: MongoDB

### 8.1 Зачем (из tech-notes + interview)

- [`tech-notes.md`](../tech-notes.md): avatars / multi-family → DB без redesign UI
- NDJSON не масштабируется для remote readonly deploy (нужен sync)
- Индексы для фильтров CAPYUI-01 быстрее in-memory parse

### 8.2 Collections (draft schema)

```javascript
// ledger_entries — mirror NDJSON rows + server metadata
{
  _id, wallet, type, date, amount, txHash, batch_id,
  mode, mock, launched_by, timestamp, period, raw  // raw = full NDJSON row
}

// action_runs — audit HTTP/CLI invocations
{
  _id, source: 'cli'|'api', action, params, result, startedAt, finishedAt, operator
}

// wallets — future multi-family (optional in v1)
{
  _id, key: 'tristan', address, displayName, avatarUrl, dailyRate, familyId
}
```

**Индексы:** `{ wallet: 1, type: 1, date: -1 }`, `{ txHash: 1 }`, `{ timestamp: -1 }`.

### 8.3 Migration strategy

1. **Dual-write:** каждая запись в NDJSON **и** Mongo (core hook в `ndjsonLogWriter.js`).
2. **Backfill script:** `capybara/scripts/migrate-ndjson-to-mongo.js` — parse existing `logs/*.ndjson`.
3. **Dual-read:** server читает Mongo primary, fallback NDJSON если коллекция пуста.
4. **Cutover:** readonly deploy использует только Mongo (sync job с локальной машины оператора).

**Driver:** `mongodb` official Node driver 6.x; URI в `CAPYBARA_MONGODB_URI`.

CLI **продолжает** писать NDJSON минимум до cutover — совместимость с текущим workflow оператора.

---

## 9. Риски и mitigations

| ID | Риск | Mitigation |
|----|------|------------|
| R1 | Сломанные пути env/logs после move | Fallback paths + migration script + gate 113 tests |
| R2 | `process.env` coupling блокирует API | Refactor ActionContext (§5.2) в Ф2 |
| R3 | Дублирование RpcProviderManager/RateLimitHelpers | Документировать; extract shared pkg позже |
| R4 | Корневой `npm test` падает | `test:capybara` script; exclude moved tests from scripts glob |
| R5 | Builder/docs ссылаются на `scripts/lib/capybara` | rg audit в M7; redirect stubs |
| R6 | Secrets в readonly deploy | Physical separation routes; no .env keys in readonly Docker image |
| R7 | Mongo + NDJSON drift | Dual-write; reconciliation job |
| R8 | ethers version drift vs hardhat | capybara pins own ethers in package.json |

---

## 10. Mapping на backlog stories

| Фаза | Stories / tasks |
|------|-----------------|
| 1–2 | **NEW:** STORY-CAPY-MIG-01 extract-to-capybara-package |
| 3 | CAPYUI-00 (server half) + API contract |
| 4 | CAPYUI-00 (web half), CAPYUI-01, CAPYUI-02 |
| 5 | **NEW:** STORY-CAPY-MDB-01 mongo ledger + sync |

Обновить [`EPIC-SCR-CAPYUI.md`](../tasks/backlog-stories/capybara-ui/EPIC-SCR-CAPYUI.md): путь `capybara-ui/` → `capybara/packages/{server,web}`.

---

## 11. Recommended execution order (checklist)

### Sprint A — Move without behavior change

- [ ] M1 scaffold package.json
- [ ] M2 move core + infrastructure copies
- [ ] M3 fix env-path + DEFAULT_LOG_DIR
- [ ] M4 move tests → 113 green
- [ ] M5 CLI + scripts shim
- [ ] M6 docs move
- [ ] M7 grep cleanup + delete old lib/capybara

### Sprint B — API-ready core

- [ ] ActionContext refactor (env + params)
- [ ] `@capybara/core` index exports
- [ ] Server skeleton readonly mode
- [ ] GET /api/logs with pagination

### Sprint C — Full local app

- [ ] Vue scaffold + design tokens
- [ ] Log viewer
- [ ] Actions runner + confirm flow
- [ ] Local mode E2E smoke

### Sprint D — Mongo (optional)

- [ ] Schema + dual-write
- [ ] Backfill
- [ ] Readonly deploy on Mongo

---

## 12. Open decisions (нужен ответ оператора)

| # | Вопрос | Варианты | Рекомендация |
|---|--------|----------|--------------|
| D1 | Имя env-файла | `capybara/.env` vs `capybara/capybara.env` | `.env` (стандарт) + `CAPYBARA_ENV_PATH` override |
| D2 | Shim `scripts/capybara.js` | forever vs deprecate | **forever** минимум 2 релиза |
| D3 | Workspaces vs flat | npm workspaces | workspaces (как spa-app isolation) |
| D4 | HTTP framework | Express vs Fastify | Express (проще, достаточно) |
| D5 | Когда Mongo | до UI vs после | **после** CAPYUI-01 (NDJSON API достаточен для MVP) |

---

## 13. Quality gate (analysis.mdc)

- [x] Инвентарь файлов — glob + grep по реальным путям
- [x] Shared deps — verified `require` в capybara + deploy
- [x] Пути env/logs — `env-path.js`, `ndjsonLogReader.js:6`
- [x] CLI entry — `scripts/capybara.js`, `CapybaraRouter.route`
- [x] Тесты — 13 files, 113 passing (ARCHITECTURE §10)
- [x] UI decisions — interview 2026-07-02, CAPYUI epic
- [x] Mongo — tech-notes avatars/DB, не выдумано
- [x] Нет claims про уже существующий код в capybara/ (только docs)

---

## 14. Связанные документы

- [ARCHITECTURE.md](../../../scripts/docs/capybara/ARCHITECTURE.md) — текущее состояние CLI
- [USER-MANUAL.md](../../../scripts/docs/capybara/USER-MANUAL.md) — операторские команды
- [LOGGING.md](../../../scripts/docs/capybara/LOGGING.md) — формат журнала
- [interview-capybara-ui-2026-07-02.md](../../../scripts/docs/analysis/interview-capybara-ui-2026-07-02.md) — UI/security decisions
- [EPIC-SCR-CAPYUI.md](../tasks/backlog-stories/capybara-ui/EPIC-SCR-CAPYUI.md) — backlog UI

---

*Документ готов к review. Следующий шаг: согласовать Open decisions (§12) → создать STORY-CAPY-MIG-01 в `capybara/docs/tasks/` → execute Sprint A.*
