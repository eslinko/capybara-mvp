# Аудит backlog Capybara: систематизация, сопоставление с планом миграции, несостыковки

- **Тип:** gap analysis · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата:** 2026-07-07
- **Вход:** [`backlog-stories/`](../tasks/backlog-stories/), UX-мокапы, [`plan-migration-scripts-to-capybara-2026-07-07.md`](plan-migration-scripts-to-capybara-2026-07-07.md)
- **Решения оператора:** зафиксированы через интерактивный опрос (см. §8)

---

## 1. Реестр backlog (verified)

### 1.1 CLI / Web3 — `backlog-stories/capybara/` (EPIC-SCR-CAPYBARA)

| Key | Файл | INDEX status | Status в файле story | Код (scripts/) |
|-----|------|--------------|----------------------|----------------|
| CAPY-00 | infra-router-env-token | 🟢 Done | 🟢 (pipeline) | ✅ есть |
| CAPY-01 | sweep-balance-to-parent | 🟢 Done | 🟢 | ✅ action 1 |
| CAPY-02 | daily-payments-reconcile | 🟢 Done | 🟢 | ✅ action 2 |
| CAPY-03 | mock-dry-run-mode | 🟢 Done | 🟢 | ✅ CAPY_MODE |
| CAPY-04 | payment-ledger-indexer | 🟢 Done | 🔵 **Backlog** | ✅ реализовано (Polygonscan + NDJSON) |
| CAPY-05 | charge-child-to-pool | 🟢 Done | 🔵 **Backlog** | ✅ action 3 |

**Эпик-файл** [`EPIC-SCR-CAPYBARA.md`](../tasks/backlog-stories/capybara/EPIC-SCR-CAPYBARA.md) **устарел:** перечисляет только CAPY-00..03; в §«Вне scope» написано «Web/UI — только CLI», хотя профиль эпика уже «Vue+Node monolith + CLI».

**Код живёт в:** `scripts/lib/capybara/` (22 файла), CLI — `scripts/capybara.js`, env — `scripts/capybara.env`, logs — `scripts/logs/capybara/`.

**Реализованные CLI actions (verified [`actions/index.js`](../../../scripts/lib/capybara/actions/index.js)):**

| # | Имя | Направление | Журнал `type` |
|---|-----|-------------|---------------|
| 0 | health check | read-only | — |
| 1 | sweep | child → parent | `sweep` |
| 2 | daily payments | parent → child | `day` + `payment` |
| 3 | charge to pool | child → parent (`all` + split) | `charge` |

---

### 1.2 Web UI — `backlog-stories/capybara-ui/` (EPIC-SCR-CAPYUI)

| Key | Статус | Суть |
|-----|--------|------|
| CAPYUI-00 | 🔵 Backlog | Vue3+Express, `CAPYUI_MODE`, app-shell, дизайн-система |
| CAPYUI-01 | 🔵 Backlog | GET `/api/logs`, фильтры, таблица журнала |
| CAPYUI-02 | 🔵 Backlog | POST `/api/actions/:n` local-only, формы 0/1/2/3, confirm modal |

**Источник решений:** interview 2026-07-02 (файл сейчас в `scripts/docs/analysis/`, не в `capybara/docs/analysis/`).

**З заявленное расположение кода:** отдельный пакет `capybara-ui/` (сиблинг `scripts/`), re-use `scripts/lib/capybara/*`.

---

### 1.3 UX / мокапы — `backlog-stories/UX/`

**Дизайн-система (SSOT, готово как спеки):**

| Артеfact | Путь | Статус реестра UX/README |
|----------|------|--------------------------|
| mockup-00 design system | `UX/mockup-00-capybara-ui-design-system/` (12 файлов: colors, tokens, vue-mapping, …) | ⏳ план |
| mockup-01 logo | `mockup-01-capybara-ui-logo-lockup.md` | ⏳ план |

**Экранные мокапы (`UX/mockups/`):**

| Файл | Story | Версия | Язык UI | Содержание |
|------|-------|--------|---------|------------|
| mockup-02-capybara-ui-app-shell | CAPYUI-00 | v2 | **English** | Dashboard + nav Dashboard/Journal/Actions |
| mockup-02a-capybara-ui-app-shell-states | CAPYUI-00 | — | EN | состояния shell (не в реестре UX/README) |
| mockup-03-capybara-ui-log-viewer | CAPYUI-01 | — | EN | Journal + типы из 5-action модели |
| mockup-04-capybara-ui-actions-runner | CAPYUI-02 | v1 | EN | **5 expandable cards** |
| mockup-04-capybara-ui-actions-deep-runner | CAPYUI-02 | v1 | EN | **дубликат slug** «actions-runner», другая структура spec |
| mockup-05-capybara-ui-confirm-modal | CAPYUI-02 | — | EN | confirm per 5 action types |

**Пять UX-действий (mockup-04, verified):**

| UX action | Смысл (из spec) | Ближайший CLI today | Новая логика |
|-----------|-----------------|---------------------|--------------|
| Exchange to Fiat | sweep child→parent, amount optional | **action 1** | + comment в журнал |
| Payment | shared purchase, split %, charge children | **action 3 `all`+split** | + required comment; UI split % |
| Daily Payment | daily allowance, from/to, rate from env | **action 2** | + **Skipped Days** (новое поле) |
| Pay Entrega | parent→child за CIDEAD, Entrega ID | **нет** | **новый action** (reward) |
| Abstract Payment | Reward (+) / Charge (-), comment required | частично 1/3 | **новый action** + direction |

---

## 2. Сопоставление с планом миграции

| Тема | План миграции (2026-07-07) | Backlog / UX | Согласовано? |
|------|---------------------------|--------------|--------------|
| Корень пакета | единый `capybara/` | `capybara-ui/` sibling | ✅ **unified capybara** (решение оператора) |
| Структура | `packages/core`, `server`, `web` | `capybara-ui/server`, `capybara-ui/web` | ✅ обновить CAPYUI paths |
| CLI shim | `scripts/capybara.js` → re-export | не описано в backlog | ⚠️ добавить STORY-CAPY-MIG-01 |
| Порядок | MIG → CAPYUI | CAPYUI без MIG story | ✅ **mig_first** |
| UI actions | CAPYUI-02 = 0/1/2/3 | mockups = 5 actions | ✅ **mockup_5** → backlog устарел |
| Навигация | 2 вкладки (interview) | Dashboard/Journal/Actions | ✅ **3 nav EN** |
| Язык | RU (CLI, CAPYUI ASCII) | EN mockups + i18n | ✅ **en_default_i18n** |
| MongoDB | Фаза 5 | нет story | ⚠️ открытый вопрос (§9) |
| Env UI mode | `CAPYBARA_UI_MODE` в плане | `CAPYUI_MODE` в CAPYUI-00 | ⚠️ унифицировать имя |
| Readonly deploy | да | да (interview Q1) | ✅ |
| Decimals в CAPYUI-01 | dynamic `getDecimals()` | hardcode «8» в story | ⚠️ исправить story |

---

## 3. Матрица несостыковок

### 3.1 Критические (влияют на scope реализации)

| ID | Несостыковка | Детали | Статус |
|----|--------------|--------|--------|
| **C1** | **Модель действий UI ≠ CLI** | CAPYUI-02 / interview: actions 0–3. Mockups: 5 product actions + comment/skipped days/Entrega. Оператор выбрал **mockup_5** → нужны **новые backend actions** и расширение журнала | 🔴 требует новых stories |
| **C2** | **CAPYUI backlog устарел относительно UX** | CAPYUI-00 shell = 2 RU-вкладки; mockup-02 = Dashboard EN. CAPYUI-02 forms = 0–3; mockup-04 = 5 cards | 🔴 обновить CAPYUI-00/01/02 |
| **C3** | **Нет story переноса кода** | План: MIG-01; INDEX/backlog: отсутствует | 🟡 создать STORY-CAPY-MIG-01 |
| **C4** | **Pay Entrega + Abstract Payment** | Нет в `actions/index.js`; mockup требует parent→child reward и bidirectional manual | 🔴 новый backend scope |

### 3.2 Документационные (не блокируют код, но вводят в заблуждение)

| ID | Несостыковка | Детали |
|----|--------------|--------|
| **D1** | Статус CAPY-04/05 в файлах story | INDEX 🟢 Done, файлы story 🔵 Backlog — **файлы не обновлены** |
| **D2** | EPIC-SCR-CAPYBARA | Нет CAPY-04/05; «Web/UI only CLI» противоречит CAPYUI |
| **D3** | Битые code links в stories | `../../../../lib/capybara/` из backlog → `capybara/lib/capybara` (не существует); код в `scripts/lib/capybara/` |
| **D4** | ARCHITECTURE / LOGGING paths | Stories ссылаются `../../capybara/ARCHITECTURE.md` → `capybara/docs/capybara/` **не существует** (живёт в `scripts/docs/capybara/`) |
| **D5** | Interview path | Stories: `../../analysis/interview-*.md` → `capybara/docs/analysis/` **пусто** (interview в `scripts/docs/analysis/`) |
| **D6** | runtime-infrastructure links | CAPY-04 → `capybara/docs/runtime-infrastructure/` **не существует** |
| **D7** | CAPY-05 journal type name | Story: `daily_payment`; код: `type:'payment'` ([`ndjsonLogWriter.js:72`](../../../scripts/lib/capybara/daily-payments/ndjsonLogWriter.js)) |
| **D8** | Два файла mockup-04 | `actions-runner.md` и `actions-deep-runner.md` — **один slug**, разное содержание; deep-runner **не в реестре** UX/README |
| **D9** | mockup-02a | Есть spec, **нет строки** в UX/README реестре |
| **D10** | Journal types в mockup-03 | Фильтры включают UX-типы (Exchange to Fiat, Pay Entrega…), CLI journal — `charge/sweep/payment/day` |

### 3.3 Технические (между backlog и кодом)

| ID | Несостыковка | Детали |
|----|--------------|--------|
| **T1** | Comment в journal | Mockups требуют comment на операциях; NDJSON schema сегодня **без поля comment** (кроме implicit в UX preview) |
| **T2** | Skipped Days | Daily Payment mockup — backend preview с вычитанием дней; **нет в action 2** ([`DailyPaymentsAction.js`](../../../scripts/lib/capybara/actions/DailyPaymentsAction.js)) |
| **T3** | Dashboard data | mockup-02: balances, counters, recent ops — **нет API** в CAPYUI backlog |
| **T4** | `process.env` coupling | CAPYUI-02 и план: S1 шов — actions читают env ([`actions/index.js:51-79`](../../../scripts/lib/capybara/actions/index.js)) |
| **T5** | Readonly + logs online | Interview Q5: logs «пока локально»; readonly deploy нужен sync/Mongo для Journal — **не в CAPYUI backlog** |

---

## 4. Предварительный маппинг «mockup_5 → backend» (для следующих stories)

Оператор выбрал **5 UX-действий как источник правды**. Черновик маппинга на backend (не финальный контракт):

```
┌─────────────────────┬──────────────────────────┬─────────────────────────────┐
│ UX action           │ v0 (reuse CLI)           │ v1 (new core logic)         │
├─────────────────────┼──────────────────────────┼─────────────────────────────┤
│ Exchange to Fiat    │ action 1 sweep           │ + comment → journal field   │
│ Payment             │ action 3 all+split       │ + comment; UI % validation  │
│ Daily Payment       │ action 2                 │ + skippedDays in owed calc  │
│ Pay Entrega         │ —                        │ NEW action 4? parent→child  │
│ Abstract Payment    │ —                        │ NEW action 5? reward/charge │
└─────────────────────┴──────────────────────────┴─────────────────────────────┘
```

**CLI 0–3 остаётся** для терминала (shim + env vars) — решение «mockup_5» расширяет **продуктовый слой**, не отменяет существующий CLI.

---

## 5. Целевая структура после решений оператора

```
capybara/                          ← unified package (решение)
  packages/
    core/                          ← бывший scripts/lib/capybara + infra copy
    server/                        ← Express API
    web/                           ← Vue 3 EN + i18n
  cli/capybara.js
  logs/
  docs/
  tests/
scripts/capybara.js                ← thin shim (forever ≥2 releases)
```

**Порядок (решение mig_first):**

1. **STORY-CAPY-MIG-01** — перенос core, paths, tests 113, CLI shim
2. **STORY-CAPYUI-00** (переписать) — 3-nav EN shell + design system from mockup-00
3. **STORY-CAPY-BE-06..09** (новые) — backend под 5 UX actions + journal comment/types
4. **CAPYUI-01/02** — Journal + Actions runner по mockups
5. **STORY-CAPY-MDB-01** (опционально) — Mongo sync для readonly deploy

---

## 6. Что согласовано с планом миграции без изменений

- Вендоринг `Logger`, `RateLimitHelpers`, `RpcProviderManager` в core
- `CAPYBARA_UI_MODE` readonly/local (переименовать из CAPYUI_MODE в stories)
- Dual-mode security: readonly без `/api/actions` и без ключей
- `confirmPayment({ confirmFn })` для web confirm
- CLI backward compat через shim
- Express + Vite monolith deploy

---

## 7. Рекомендуемые немедленные doc-правки (без кода)

| Приоритет | Действие |
|-----------|----------|
| P0 | Создать `STORY-CAPY-MIG-01` в backlog + строка в INDEX |
| P0 | Обновить CAPYUI-00/01/02 под mockup-02/03/04/05 и unified `capybara/` |
| P1 | Sync status CAPY-04/05 story files → Done |
| P1 | Обновить EPIC-SCR-CAPYBARA (CAPY-04/05, убрать «only CLI») |
| P1 | Скопировать/перелинковать analysis + interview → `capybara/docs/analysis/` |
| P1 | UX/README: добавить mockup-02a; разрешить duplicate mockup-04 (pick canonical) |
| P2 | EPIC-SCR-CAPYUI: path `capybara-ui/` → `capybara/packages/{server,web}` |

---

## 8. Решения оператора (2026-07-07, интерактивный опрос)

| Вопрос | Выбор | Следствие |
|--------|-------|-----------|
| Модель действий UI | **mockup_5** (5 actions) | CAPYUI-02 переписать; новые backend stories; CLI 0–3 сохранить для терминала |
| Расположение кода | **unified capybara** | Один monorepo; deprecate concept `capybara-ui/` sibling |
| Навигация v1 | **Dashboard + Journal + Actions** | CAPYUI-00 ≠ interview ASCII; нужен Dashboard API/story |
| Язык v1 | **English default + i18n** | Mockups = SSOT copy; RU через i18n позже |
| Порядок работ | **mig_first** | CAPYUI-00 только после MIG-01 |

---

## 9. Открытые вопросы (не задавались — нужны позже)

> **Рабочие defaults для roadmap:** см. [§12.11](#1211-разрешение-открытых-вопросов-o1o6-рабочие-defaults-для-плана).

| # | Вопрос | Контекст |
|---|--------|----------|
| O1 | **MongoDB в v1 readonly?** | Journal online без sync невозможен, если logs только локально (interview Q5) |
| O2 | **Canonical mockup-04** | `actions-runner.md` vs `actions-deep-runner.md` — какой SSOT? |
| O3 | **Имена env** | `CAPYUI_MODE` vs `CAPYBARA_UI_MODE` |
| O4 | **Нумерация новых actions** | Pay Entrega / Abstract = action 4/5 или отдельный `ProductAction` layer? |
| O5 | **Journal type taxonomy** | UX labels vs `charge/sweep/payment/day` — новые types или `comment` + `category`? |
| O6 | **Dark theme** | Открыто в CAPYUI-00; mockup-00 поддерживает tokens — v1 или v2? |

---

## 10. Quality gate (analysis.mdc)

- [x] Все story keys сверены с INDEX и файлами
- [x] UX mockups прочитаны (mockup-02, 04, journal types grep)
- [x] CLI actions сверены с `actions/index.js`
- [x] Пути к коду проверены (lib/capybara в scripts, не в capybara/)
- [x] Решения оператора зафиксированы
- [x] Нет выдуманных «уже реализовано в capybara/» — код только в scripts/
- [ ] O1–O6 — ожидают следующего раунда решений

---

## 11. Связанные документы

- **Operational progress (бегунок):** [ROADMAP.md](../tasks/backlog-stories/ROADMAP.md)
- **План эпиков и маппинг на mockups:** [§12](#12-план-эпиков-добавление-изменение-маппинг-на-несостыковки-и-mockup-target) (этот документ)
- [plan-migration-scripts-to-capybara-2026-07-07.md](plan-migration-scripts-to-capybara-2026-07-07.md)
- [backlog INDEX](../tasks/backlog-stories/INDEX.md)
- [EPIC-SCR-CAPYUI](../tasks/backlog-stories/capybara-ui/EPIC-SCR-CAPYUI.md)
- [UX README](../tasks/backlog-stories/UX/README.md)
- Код: [`scripts/lib/capybara/`](../../../scripts/lib/capybara/)

---

## 12. План эпиков: добавление, изменение, маппинг на несостыковки и mockup-target

**Целевое состояние (SSOT UX):** мокапы `mockup-00` … `mockup-05` (+ `mockup-02a` states).  
**Продукт:** Capybara Family Wallet — EN UI, навигация Dashboard / Journal / Actions, 5 product operations, журнал «одна строка = одна tx», confirm-dialog без повторного ввода суммы (mockup-05).

**Принцип эпиков:** не переписывать Done CLI (CAPY-00..05), а **надстроить** product layer + UI; CLI 0–3 сохраняется через shim для терминала.

---

### 12.1 Карта эпиков (as-is → to-be)

| Epic | Статус | Действие | Зависит от |
|------|--------|----------|------------|
| **EPIC-SCR-CAPYBARA** | 🟢 Done (CLI) | **Закрыть + doc-fix** (D1,D2,D7); вынести из active pipeline | — |
| **EPIC-SCR-CAPY-MIG** | 🆕 | **Создать** — перенос `scripts/` → `capybara/` | — |
| **EPIC-SCR-CAPY-CORE** | 🆕 | **Создать** — product backend под 5 UX operations | MIG-01 |
| **EPIC-SCR-CAPYUI** | 🔵 Backlog | **Переписать** scope/paths/stories под mockups | MIG-01, частично CORE |
| **EPIC-SCR-CAPY-DATA** | 🆕 (фаза 2) | **Создать** — Mongo + readonly deploy journal | MIG-01, CAPYUI-01 |
| **EPIC-SCR-CAPY-DOC** | 🆕 (parallel) | **Создать** — hygiene links, analysis relocation (D3–D6,D8,D9) | MIG-01 |

```
Фаза A (foundation)
  EPIC-SCR-CAPY-MIG ──► EPIC-SCR-CAPY-DOC (parallel)

Фаза B (product backend)
  EPIC-SCR-CAPY-CORE ──► journal v2 + 5 operations + preview APIs

Фаза C (UI)
  EPIC-SCR-CAPYUI (00→05) ── depends on CORE APIs

Фаза D (online journal, optional)
  EPIC-SCR-CAPY-DATA
```

---

### 12.2 EPIC-SCR-CAPY-MIG — Extract & standalone package

**Goal:** код и тесты живут в `capybara/`; CLI через shim работает как сейчас.

| Story | Тип | Scope | Закрывает |
|-------|-----|-------|-----------|
| **STORY-SCR-CAPY-MIG-01** | infra | Scaffold `capybara/package.json`, workspaces `packages/core` | C3, plan §4 |
| **STORY-SCR-CAPY-MIG-02** | move | Перенос 22 файлов core + 3 infra utils | plan M2 |
| **STORY-SCR-CAPY-MIG-03** | paths | `env-path`, `DEFAULT_LOG_DIR`, migrate logs/env | plan M3, D4 prep |
| **STORY-SCR-CAPY-MIG-04** | tests | 13 test files → `capybara/tests/`, 113 green | plan gate |
| **STORY-SCR-CAPY-MIG-05** | cli | `capybara/cli/capybara.js` + `scripts/capybara.js` shim | plan M5 |
| **STORY-SCR-CAPY-MIG-06** | cleanup | grep + удаление `scripts/lib/capybara`, root test script | plan M7, D3 |

**Gate:** `CAPYBARA_ACTION=0 node scripts/capybara.js` + `cd capybara && npm test`.

**Mockup impact:** нет прямого UX; блокирует все UI/CORE stories.

---

### 12.3 EPIC-SCR-CAPY-CORE — Product backend (mockup-target logic)

**Goal:** HTTP/API и web могут выполнять 5 UX operations; журнал соответствует mockup-03.

**Архитектурное решение (рекомендация для O4):** слой **`ProductAction`** поверх legacy CLI actions — не ломать `CAPYBARA_ACTION=1..3`, добавить `POST /api/product-actions/:key`.

| Product key (UX) | Legacy base | Новое в core |
|------------------|-------------|--------------|
| `exchange-to-fiat` | action 1 sweep | + optional comment |
| `payment` | action 3 `all`+split | + required comment, % UI validation |
| `daily-payment` | action 2 | + `skippedDays`, preview endpoint |
| `pay-entrega` | parent→child transfer | + `entregaId`, comment |
| `abstract-payment` | sweep OR charge OR parent transfer | direction reward/charge |

#### Stories

| Story | Mockup | Scope (verified gaps) | Закрывает |
|-------|--------|----------------------|-----------|
| **STORY-SCR-CAPY-06** | mockup-03 §2 | **Journal v2:** поля `operation` (5 UX enum), `comment`, `group_id`; writer/readers; backward compat с `type` | T1, D10, O5 |
| **STORY-SCR-CAPY-07** | mockup-04 §8 | **Exchange to Fiat** product action + comment в journal | C1 partial |
| **STORY-SCR-CAPY-08** | mockup-04 §9 | **Payment** product action (split %, comment, multi-tx, shared `group_id`) | C1, C4 partial |
| **STORY-SCR-CAPY-09** | mockup-04 §10 | **Daily Payment** + `skippedDays` в owed calc + **preview API** (`GET /api/daily-payment/preview`) | T2, C1 |
| **STORY-SCR-CAPY-10** | mockup-04 §11 | **Pay Entrega** — parent→child, entregaId, comment | C4 |
| **STORY-SCR-CAPY-11** | mockup-04 §12 | **Abstract Payment** — reward (+) / charge (-), required comment | C4 |
| **STORY-SCR-CAPY-12** | CAPYUI-02 | **ActionContext** — params object + `confirmFn` injection; CLI env fallback | T4, S1 |
| **STORY-SCR-CAPY-13** | mockup-02 §7 | **Dashboard read API:** balances (per child + pool), recent activity (last N journal tx rows), connection health | T3 |

**Journal v2 — целевая схема tx-строки (draft, для CAPY-06):**

```json
{
  "type": "sweep|charge|payment|reward|manual",
  "operation": "exchange_to_fiat|payment|daily_payment|pay_entrega|abstract_payment",
  "group_id": "uuid-or-batch_id",
  "comment": "Gift for mom",
  "entrega_id": "CIDEAD · Entrega 4",
  "amount": "2000000000",
  "from": "0x…",
  "to": "0x…",
  "txHash": "0x…",
  "child": "tristan",
  "timestamp": "ISO",
  "mode": "gfl_reality",
  "mock": false
}
```

**Правило mockup-03:** UI Journal показывает **только tx-строки**; `type:day` остаётся internal для reconcile (не в таблице) — новая несостыковка **G1** (см. §12.6).

**Порядок внутри CORE:** 06 → 12 → (07,08,09 параллельно) → 10,11 → 13.

---

### 12.4 EPIC-SCR-CAPYUI — Web app (переписать под mockups)

**Изменения эпика (файл `EPIC-SCR-CAPYUI.md`):**
- Path: `capybara/packages/{server,web}` (не `capybara-ui/`)
- SSOT UX: mockup-00..05
- Nav: Dashboard / Journal / Actions (EN + i18n scaffold)
- Env: **`CAPYBARA_UI_MODE=readonly|local`** (унификация O3)
- Confirm: **mockup-05** (preview + Confirm/Cancel), **не** retype sum из interview

| Story | Было | Станет (mockup SSOT) | Закрывает |
|-------|------|----------------------|-----------|
| **CAPYUI-00** | 2 RU tabs, CAPYUI_MODE | Monorepo shell, 3-nav EN, design tokens mockup-00, `/api/health`, readonly/local gate | C2, D8 partial |
| **CAPYUI-01** | CLI journal types, RU | Journal mockup-03: filters (operation/child/period/amount/search), sort, grouping by `group_id`, explorer icon | C2, D10, T1 |
| **CAPYUI-02** | forms 0–3 | Actions mockup-04 **canonical** (`actions-runner.md`): 5 expandable cards, states, preview | C1, C2, D8 |
| **CAPYUI-03** 🆕 | — | Dashboard mockup-02 + 02a: Quick Actions, Metrics, Recent Activity | C2, T3 |
| **CAPYUI-04** 🆕 | — | `CapyConfirmationDialog` mockup-05: preview, warning, success/error, discard guard | C2, **T6** |
| **CAPYUI-05** 🆕 | — | i18n scaffold (EN default, RU resource file stub), language switcher mockup-02 | §8 decision |

**CAPYUI-02 split (optional):** если story слишком большая — `CAPYUI-02a` (forms) + `CAPYUI-02b` (submit flow + confirm integration).

**Порядок:** 00 → 05 → (03, 01 параллельно после CAPY-13) → 02 + 04 (после CORE 07–11).

**API contract (server, local mode):**

```
GET  /api/health
GET  /api/dashboard                    ← CAPY-13
GET  /api/logs                         ← CAPYUI-01, paginated
GET  /api/daily-payment/preview        ← CAPY-09
POST /api/product-actions/:key         ← CORE 07–11
POST /api/product-actions/:key/confirm ← async confirm flow (CAPY-12)
```

Readonly mode: только `health`, `dashboard` (balances без keys? или из synced DB), `logs`.

---

### 12.5 EPIC-SCR-CAPY-DATA — Journal online (фаза D)

**Goal:** readonly deploy показывает Journal без локальных NDJSON (закрывает T5, O1).

| Story | Scope | Mockup | Зависит |
|-------|-------|--------|---------|
| **STORY-SCR-CAPY-MDB-01** | Mongo schema mirror journal v2; dual-write from core writer | mockup-03 online | CAPY-06 |
| **STORY-SCR-CAPY-MDB-02** | Backfill NDJSON → Mongo; `GET /api/logs` reads Mongo primary | mockup-03 | MDB-01 |
| **STORY-SCR-CAPY-MDB-03** | Sync job local→cloud для readonly deploy | mockup-03 | MDB-02 |

**Gate:** readonly instance показывает те же строки, что local Journal (mockup-03 sample rows).

---

### 12.6 EPIC-SCR-CAPY-DOC — Documentation hygiene

| Story | Scope | Закрывает |
|-------|-------|-----------|
| **STORY-SCR-CAPY-DOC-01** | Sync CAPY-04/05 story status → Done; fix EPIC-SCR-CAPYBARA | D1, D2 |
| **STORY-SCR-CAPY-DOC-02** | Move `scripts/docs/capybara/*` → `capybara/docs/capybara/`; fix all story links | D4 |
| **STORY-SCR-CAPY-DOC-03** | Copy analysis/interview → `capybara/docs/analysis/` | D5 |
| **STORY-SCR-CAPY-DOC-04** | UX/README: +mockup-02a; canonical mockup-04 = `actions-runner.md`; archive `actions-deep-runner.md` | D8, D9, O2 |
| **STORY-SCR-CAPY-DOC-05** | Update INDEX.md — new epics + story keys | — |

---

### 12.7 Матрица: несостыковка → epic/story → mockup → deliverable

| ID | Epic | Story(ies) | Mockup anchor | Deliverable (definition of done) |
|----|------|------------|---------------|----------------------------------|
| **C1** | CORE + CAPYUI | CAPY-07..11, CAPYUI-02 | mockup-04 | 5 forms submit → on-chain/mock tx + journal rows |
| **C2** | CAPYUI | CAPYUI-00,01,02,03,04 | mockup-02..05 | EN app matches specs; old CAPYUI ASCII deprecated |
| **C3** | MIG | CAPY-MIG-01..06 | — | code in `capybara/packages/core` |
| **C4** | CORE | CAPY-10, CAPY-11 | mockup-04 §11–12 | Pay Entrega + Abstract Payment work E2E |
| **D1** | DOC | CAPY-DOC-01 | — | story files status = INDEX |
| **D2** | DOC | CAPY-DOC-01 | — | EPIC-SCR-CAPYBARA closed, lists 00–05 Done |
| **D3** | MIG + DOC | CAPY-MIG-06, CAPY-DOC-02 | — | links resolve to `packages/core/src` |
| **D4** | MIG + DOC | CAPY-MIG-03, CAPY-DOC-02 | — | ARCHITECTURE in `capybara/docs/capybara/` |
| **D5** | DOC | CAPY-DOC-03 | — | interview in `capybara/docs/analysis/` |
| **D6** | DOC | CAPY-DOC-02 | — | runtime-inf links → scripts or capybara mirror |
| **D7** | DOC | CAPY-DOC-01 | — | story text uses `type:payment` not `daily_payment` |
| **D8** | DOC + CAPYUI | CAPY-DOC-04, CAPYUI-02 | mockup-04 runner | one canonical spec |
| **D9** | DOC + CAPYUI | CAPY-DOC-04, CAPYUI-03 | mockup-02a | states covered in implementation |
| **D10** | CORE + CAPYUI | CAPY-06, CAPYUI-01 | mockup-03 §6.3 | operation filter = 5 UX labels |
| **T1** | CORE | CAPY-06 | mockup-03 col Comment | `comment` persisted in NDJSON/Mongo |
| **T2** | CORE | CAPY-09 | mockup-04 §10.3 | preview shows skipped days effect |
| **T3** | CORE + CAPYUI | CAPY-13, CAPYUI-03 | mockup-02 §6–8 | dashboard API + UI |
| **T4** | CORE | CAPY-12 | mockup-05 | ProductAction params, not env-only |
| **T5** | DATA | CAPY-MDB-01..03 | mockup-03 readonly | cloud journal readable |
| **T6** 🆕 | CAPYUI | CAPYUI-04 | mockup-05 §5–14 | confirm = preview review, **no** retype sum |
| **G1** 🆕 | CORE + CAPYUI | CAPY-06, CAPYUI-01 | mockup-03 §2.1 | journal API excludes `type:day` rows |

---

### 12.8 Mockup feature checklist → story coverage

| Mockup feature | Story | Backend | Frontend | Status today |
|----------------|-------|---------|----------|--------------|
| Design tokens + Vue mapping | CAPYUI-00, mockup-00 | — | web | spec only |
| Logo + favicon | CAPYUI-00, mockup-01 | — | web | spec only |
| Header 3-nav EN + i18n switcher | CAPYUI-00,05 | — | web | ❌ |
| Connection status Connected/Offline | CAPYUI-00 | `/api/health` | web | ❌ |
| Quick Actions 5 cards | CAPYUI-03 | links to Actions | web | ❌ |
| Metrics balances + pool | CAPYUI-03 | CAPY-13 | web | ❌ partial (balanceOf exists) |
| Recent Activity | CAPYUI-03 | CAPY-13 | web | ❌ |
| Journal filters 6 types | CAPYUI-01 | CAPY-06 | web | ❌ |
| Journal grouping `group_id` | CAPYUI-01 | CAPY-06,08 | web | ❌ |
| Journal search comment/tx | CAPYUI-01 | CAPY-06 | web | ❌ |
| Explorer ↗ icon | CAPYUI-01 | config chainId | web | ❌ |
| Exchange form + comment | CAPYUI-02 | CAPY-07 | web | ❌ partial (action 1) |
| Payment split % + comment | CAPYUI-02 | CAPY-08 | web | ❌ partial (action 3) |
| Daily Payment skipped days + preview | CAPYUI-02 | CAPY-09 | web | ❌ partial (action 2) |
| Pay Entrega + entregaId | CAPYUI-02 | CAPY-10 | web | ❌ |
| Abstract reward/charge | CAPYUI-02 | CAPY-11 | web | ❌ |
| Confirm dialog preview | CAPYUI-04 | CAPY-12 | web | ❌ |
| Confirm success → Open Journal | CAPYUI-04 | — | web | ❌ |

---

### 12.9 Рекомендуемая последовательность спринтов

| Sprint | Epics | Stories | Exit criteria |
|--------|-------|---------|---------------|
| **S1** | MIG + DOC | MIG-01..06, DOC-01..05 | 113 tests, shim CLI, INDEX updated |
| **S2** | CORE | CAPY-06, CAPY-12 | journal v2 write/read; ProductAction router |
| **S3** | CORE | CAPY-07,08,09 | 3 legacy-mapped operations + preview |
| **S4** | CORE | CAPY-10,11,13 | Entrega + Abstract + dashboard API |
| **S5** | CAPYUI | CAPYUI-00,05 | shell + i18n scaffold builds |
| **S6** | CAPYUI | CAPYUI-03,01 | Dashboard + Journal |
| **S7** | CAPYUI | CAPYUI-02,04 | Actions + confirm E2E local mode |
| **S8** | DATA (opt) | MDB-01..03 | readonly deploy journal |

---

### 12.10 Обновление INDEX.md (целевые строки)

Добавить секции:

```markdown
## EPIC-SCR-CAPY-MIG (migration)
| STORY-SCR-CAPY-MIG-01..06 | Extract to capybara/ | 🔵 Backlog |

## EPIC-SCR-CAPY-CORE (product backend)
| STORY-SCR-CAPY-06..13 | Journal v2 + 5 UX operations | 🔵 Backlog |

## EPIC-SCR-CAPYUI (updated)
| CAPYUI-00..05 | Family Wallet UI | 🔵 Backlog |

## EPIC-SCR-CAPY-DATA (optional)
| STORY-SCR-CAPY-MDB-01..03 | Mongo journal sync | 🔵 Backlog |
```

Пометить **EPIC-SCR-CAPYBARA** как `🟢 Closed (CLI complete)`.

---

### 12.11 Разрешение открытых вопросов O1–O6 (рабочие defaults для плана)

| # | Default для плана | Обоснование |
|---|-------------------|-------------|
| O1 | Mongo **не в v1 UI**, только S8 | local Journal достаточен для S5–S7 |
| O2 | Canonical = **`mockup-04-capybara-ui-actions-runner.md`** | newer date (2026-07-04), referenced by mockup-05 |
| O3 | **`CAPYBARA_UI_MODE`** | единый префикс с CAPYBARA_* |
| O4 | **`ProductAction` layer**, CLI 1–3 untouched | backward compat + mockup keys |
| O5 | **`operation` + legacy `type`** | mockup filters + reconcile `day` rows |
| O6 | Light theme **v1**; dark **v2** | mockup-02 light-first |

---

### 12.12 Quality gate §12 (analysis.mdc)

- [x] Epic plan tied to verified mockup sections (mockup-02 §6–8, mockup-03 §2–7, mockup-04 §8–12, mockup-05)
- [x] Each critical mismatch C1–C4 maps to ≥1 story
- [x] CLI preservation explicit (ProductAction layer, shim)
- [x] New gap G1 (day rows hidden) and T6 (confirm UX) documented
- [x] Defaults for O1–O6 stated as plan assumptions, not hidden decisions

---

### 12.13 Operational SSOT прогресса

**Roadmap с бегунком:** [ROADMAP.md](../tasks/backlog-stories/ROADMAP.md) — 37 stories, phase runners A–D, validation protocol.  
**Index:** [INDEX.md](../tasks/backlog-stories/INDEX.md) — canonical keys по 6 пакетам эпиков.

Обновлять ROADMAP **только** после прохождения Validation Gate story (§12 → ROADMAP «Протокол актуализации»).

---

*Следующий шаг (execution): **STORY-SCR-CAPY-MIG-01** — monorepo scaffold.*
