# REQ-class Soft — Connector Scheme A · MCP client Bearer handoff Soft≠Live

- **Тип:** analysis / requirements-for-handoff · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **UTC:** `2026-12-04T12:06:54Z` (`builder_resolve_queue.py --print-utc-now`)
- **Consumers:** `doge-connector` (operator handoff) · Capybara host Present · Cursor/Skill MCP client
- **Fence:** один analysis-файл · ≠ tip/pkg · ≠ invent Live Pass · ≠ private keys · name≠create code в этой волне
- **Parent ask:** схема A — коннектор после verify кладёт пользовательский Bearer в правильное место для MCP-клиента (не общий `.env` системы)

---

## 0. Короткие ответы (operator Q)

### 0.1 «Skill задаёт, откуда брать токен и куда редиректить?»

**Частично / сегодня — нет полного авто-flow.**

| Что Present на диске | Факт |
|----------------------|------|
| Thin Skill [`../manuals/mcp-thin-skill/INSTRUCTIONS.md`](../manuals/mcp-thin-skill/INSTRUCTIONS.md) | Логин **out-of-band** (коннектор/Sign → `/auth/challenge` → `/auth/verify`), затем **вручную** вставить Bearer в Skill secret / MCP header. Авто-redirect URL «когда MCP потребовал auth» в Skill **не задан**. |
| [`mcp-client.config.json`](../manuals/mcp-thin-skill/mcp-client.config.json) | Скелет: URL `/mcp` + слот секрета `CAPY_MCP_BEARER_SECRET` (kind bearer). Это «куда клиент ждёт строку», не «коннектор сам открой и положи». |
| Workspace [`.cursor/mcp.json`](../../../.cursor/mcp.json) | Статичный header `Authorization: Bearer ${env:CAPY_MCP_BEARER_SECRET}`. Источник = env машины/оператора, не кука браузера. |

**Итог:** Skill сегодня учит **человека/оператора**, не описывает готовый OAuth redirect loop IDE ↔ коннектор. Схема A ниже — целевые требования к коннектору и handoff.

### 0.2 «Авторизация уже на уровне MCP? Или это MCP-08?»

**Проверка на хосте уже есть (MCP tools). MCP-08 ≠ реализация Scheme A.**

| Слой | Present? | Что делает |
|------|----------|------------|
| Host MCP gate ([`../../host/mcp/mcpToolGate.js`](../../host/mcp/mcpToolGate.js) · MCP-02 Done) | **Да** | На вход tool: Bearer из HTTP → DualAuth → parent assert → RoleGate. Без валидной сессии → 401 `EAUTH_*`. Чат роль не выдаёт (AC-M08). |
| Выдача Bearer (`/auth/verify` · `host/authHttp.js`) | **Да** | Коннектор/Sign получает `token` после подписи. TTL сейчас default 1h (env TTL Absent — отдельная AUTH-08 story-wave, если материализована). |
| [`STORY-SCR-CAPY-MCP-08-…`](../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator.md) | **Docs Todo** | Runbook Soft: как обновить Bearer **out-of-band** и не путать с Cursor `mcp_auth`. **Не** мост коннектор → MCP client secret store. OAuth/redirect callback — Out of scope MCP-08. |

**Итог:** «Дверь на MCP» уже проверяет билет. Не хватает реалистичной доставки **пользовательского билета** в карман MCP-клиента (Scheme A). MCP-08 закрывает доку про ручной путь оператора, не продуктовый handoff.

---

## 1. Словарь (без мета)

| Термин | Простыми словами |
|--------|------------------|
| **Bearer** | Строка пропуска после `/auth/verify`. Кладётся в заголовок `Authorization: Bearer …`. |
| **`CAPY_BEARER_SECRET`** | Секрет **хоста** для подписи/проверки сессий. Это не билет пользователя. Не класть в коннектор и не путать с Bearer. |
| **Пользовательский Bearer** | Именно `token` из ответа verify. Его должен нести MCP-клиент пользователя. |
| **Skill secret slot** | Место в клиенте (ChatGPT Skill / аналог), куда кладётся эфемерный Bearer. Имя слота в скелете: `CAPY_MCP_BEARER_SECRET`. |
| **Cursor env** | Переменная окружения процесса IDE, на которую ссылается `.cursor/mcp.json`. Сегодня типичный операторский путь; для многопользовательского UX — слабое место. |
| **Handoff** | Действие коннектора после успешного verify: передать Bearer **в хранилище MCP-клиента**, не в чат и не в clipboard report. |
| **Deep link / callback URL** | Адрес, который открывает или уведомляет MCP-клиент/агент: «вот токен, положи в secret». Конкретная схема URL для Cursor — **Unknown**, пока не зафиксирован контракт клиента (см. §3). |
| **Cursor `mcp_auth`** | Логин IDE к своему MCP-брокеру. **Не равен** Capybara DualAuth Bearer. |

---

## 2. Схема A — целевой поток (требования)

```mermaid
sequenceDiagram
  participant User as User
  participant McpClient as MCP_client_Skill_or_Cursor
  participant Conn as doge_connector
  participant Host as Capybara_host

  Note over User,Host: Trigger — tool call needs auth or explicit login
  McpClient->>User: open Connector platform-auth URL with correlation
  User->>Conn: Sign wallet
  Conn->>Host: POST /auth/challenge
  Host-->>Conn: challengeId plus message
  Conn->>Conn: personal_sign
  Conn->>Host: POST /auth/verify
  Host-->>Conn: token Bearer plus expiresAt
  Conn->>McpClient: Handoff Bearer into client secret store NOT chat
  McpClient->>Host: MCP /mcp Authorization Bearer user token
  Host->>Host: DualAuth plus parent RoleGate
  Host-->>McpClient: tool result or 401
```

---

## 3. Требования к коннектору (`doge-connector`) — Scheme A

### 3.1 In scope

После успешного `platform-auth` verify против Capybara host коннектор **обязан** доставить пользовательский Bearer в **handoff sink**, понятный MCP-клиенту, а не оставить только UI-статус «ok» без канала передачи.

Опереться на уже зафиксированное в коннекторе ([`doge-connector/docs/requirements/01-platform-challenge-signing.md`](../../../doge-connector/docs/requirements/01-platform-challenge-signing.md) § Return path): credentials остаются в platform flow (session / deep-link / platform-owned handoff); **не** чат / clipboard report / URL query с токеном в открытом виде для логов.

### 3.2 Handoff sink (куда класть) — контракт классов

Коннектор должен поддерживать **хотя бы один** явный sink на запуск (параметр launch / platform config). До выбора продуктом конкретной Cursor URL-схемы — зафиксировать **классы**:

| Sink class | Смысл | Когда |
|------------|-------|-------|
| **S1 Skill secret write** | Запись в именованный secret slot MCP/Skill клиента (`CAPY_MCP_BEARER_SECRET` или эквивалент из client config) | Thin Skill / агент с secret API |
| **S2 Deep link callback** | Открыть callback URL клиента с одноразовым handoff-кодом **или** фрагментом, который клиент обменивает/читает как Bearer без попадания в server logs | Desktop IDE / native MCP client |
| **S3 Opener postMessage** | Если коннектор открыт из webview/popup того же продукта — `postMessage` с Bearer только на allowlisted origin | Web MCP UI |
| **S4 BFF session** | Коннектор отдаёт Bearer только своему backend; MCP-клиент ходит в BFF без сырого токена в браузере | Многопользовательский web |

**Запрещённые sink** (privacy AC уже у коннектора): clipboard v1 report, чат скилла как канал Bearer, query `?token=` в долгой истории URL, localStorage на чужом origin без контракта.

**Кука браузера сама по себе не является достаточным sink для Cursor MCP** — IDE не читает cookies вкладки коннектора. Кука допустима только как внутренность S3/S4 на том же web origin.

### 3.3 Acceptance Criteria (коннектор)

- **AC-A-01 Launch:** В `mode=platform-auth` с `platform=capybara` (или id из `CONNECTOR_PLATFORMS`) коннектор выполняет challenge → sign → verify против platform origin (Present flow).
- **AC-A-02 Token source:** Единственный источник пользовательского Bearer для handoff — поле `token` успешного ответа `POST /auth/verify` хоста ([`host/authHttp.js`](../../host/authHttp.js)). Не путать с `CAPY_BEARER_SECRET`.
- **AC-A-03 Handoff required:** При успехе verify коннектор выполняет ровно один выбранный sink S1/S2/S3/S4; UI показывает статус handoff (успех/ошибка) без печати полного токена в чат.
- **AC-A-04 Correlation:** Если запуск с `#run=` / эквивалентом — handoff привязан к тому же run; чужой run не получает токен.
- **AC-A-05 TTL honesty:** Коннектор передаёт или отображает `expiresAt` из verify (если Present в ответе) клиенту/UI; не утверждает «бессрочный» Pass. Soft≠Live.
- **AC-A-06 Keys never:** Ни private keys, ни `CAPY_BEARER_SECRET` хоста, ни service role не появляются в коннекторе / handoff payload.
- **AC-A-07 Fail closed:** Если sink не сконфигурирован или callback origin не в allowlist — не считать login «готовым для MCP»; явная ошибка handoff. Verify на хосте может пройти, но продуктовый AC Scheme A = verify **и** handoff.
- **AC-A-08 MCP client contract note:** Документировать для интегратора: после handoff MCP-клиент должен слать `Authorization: Bearer <user token>` на `https://<HOST>/mcp` ([`.cursor/mcp.json`](../../../.cursor/mcp.json) паттерн / Skill config). Cursor `mcp_auth` ≠ этот Bearer.

### 3.4 Требования к MCP-клиенту (не коннектор, но парный контракт)

Чтобы коннектор «положил в правильное место», клиент должен уметь хотя бы одно из:

1. Принять запись в secret slot и подставлять её в MCP headers на каждый вызов; **или**
2. Обработать deep link / callback и обновить in-memory / OS keychain Bearer для сессии; **или**
3. Ходить через BFF (S4) без сырого токена в IDE env.

**Verified gap Soft:** текущий Cursor путь через `${env:CAPY_MCP_BEARER_SECRET}` не автоматически связан с коннектором — нужен явный клиентский адаптер или операторская вставка (MCP-08 runbook). Invent конкретного Cursor deep-link API без документации Cursor → **Unknown**; не замораживать вымышленный URL в этом файле.

### 3.5 Out of scope (этот документ)

- Реализация кода коннектора / хоста / Cursor-плагина в этой волне.
- Invent MCP tool «login» на Capybara host.
- Подмена DualAuth кукой без Bearer на `/mcp` (хост сейчас ждёт Bearer header — менять transport = отдельная product wave).
- Общий операторский `.env` как хранилище пользовательских токенов.
- tip / pkg flip.
- MCP-08 как замена этому пакету требований — разные классы deliverable.

---

## 4. Verified state vs target

| Item | State |
|------|-------|
| Host `/auth/challenge\|verify` → Bearer | Present (`host/authHttp.js`) |
| Host MCP DualAuth на tools | Present (`host/mcp/mcpToolGate.js`) |
| Thin Skill out-of-band paste инструкция | Present (`mcp-thin-skill/INSTRUCTIONS.md`) |
| Connector platform-auth Sign flow | Present (REQ 01 коннектора; Soft≠Live) |
| Connector → MCP client secret auto handoff (S1–S4) | **Absent** как закрытый продуктовый мост для Cursor env — этот документ задаёт требования |
| Skill авто-redirect при 401 MCP | **Absent** в INSTRUCTIONS |

---

## 5. Related

- Thin Skill: [`../manuals/mcp-thin-skill/INSTRUCTIONS.md`](../manuals/mcp-thin-skill/INSTRUCTIONS.md) · [`mcp-client.config.json`](../manuals/mcp-thin-skill/mcp-client.config.json)
- MCP-08 runbook story: [`../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator.md`](../tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator.md)
- Gaps operator report: [`gaps-mcp-operator-family-report-2026-12-04.md`](./gaps-mcp-operator-family-report-2026-12-04.md) G-AUTH-01
- Connector REQ return path: [`../../../doge-connector/docs/requirements/01-platform-challenge-signing.md`](../../../doge-connector/docs/requirements/01-platform-challenge-signing.md)
- Host gate: [`../../host/mcp/mcpToolGate.js`](../../host/mcp/mcpToolGate.js)
- Arch Skill + Bearer: [`../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md)

---

## 6. Handoff note для оператора

Этот файл можно передать в диалог/пакет `doge-connector` как вход требований на Scheme A handoff. Он не заменяет официальный REQ файл коннектора до явной миграции/дописки туда § Return path; класс deliverable здесь = **analysis requirements packet** Soft≠Live.
