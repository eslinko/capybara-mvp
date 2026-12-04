# TECH — Matrix debug terminal для mint UI

- **Тип:** technical solution (не execute)  
- **Дата:** 2026-10-12  
- **Brief:** [STORY-SCR-CAPY-MINT-05](STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md)  
- **Impl story:** [STORY-SCR-CAPY-MINT-06](STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)  
- **Validation UX gap:** [VALIDATION-MINT-01-04 §5](VALIDATION-MINT-01-04-2026-10-12.md)

---

## 1. Цель решения

Сделать каждое нажатие Mint **наблюдаемым**: краткий `#status` снова виден + **append-only Matrix-терминал** под кнопками с полным debug blockchain и ошибок (включая `insufficient funds` при нулевом MATIC и RPC fail).

**Решение по поверхностям (зафиксировано):** **оба** — fix visibility `#status` **и** полный след в терминале.

---

## 2. DOM / layout

В [`capybara-mint-v2.html`](../../../../scripts/capybara-mint-v2.html) внутри `.container`, **после** `.button-group` (и логично рядом с `#status`):

```html
<div class="status" id="status"></div>
<section class="mint-debug" aria-label="Blockchain debug terminal">
  <div class="mint-debug-header">DEBUG // POLYGON</div>
  <pre id="mintDebugTerminal" class="mint-debug-terminal" role="log" aria-live="polite"></pre>
</section>
```

Порядок: кнопки → `#status` (краткий) → `#mintDebugTerminal` (полный лог).  
Терминал не вставлять над формой и не поверх кнопок.

---

## 3. CSS (Matrix look)

Классы (имена стабильные для MINT-06):

| Класс / id | Правила |
|------------|---------|
| `.mint-debug` | margin-top ≈ 16–22px; full width контейнера |
| `.mint-debug-header` | мелкий uppercase label; цвет приглушённо-зелёный |
| `#mintDebugTerminal` / `.mint-debug-terminal` | `background: #0a0a0a` (или `#000`); `color: #00ff41` (допуск `#33ff66`); `font-family: ui-monospace, "Courier New", monospace`; `font-size: 12px`; `line-height: 1.4`; `padding: 12px`; `max-height: 220px` (допуск 180–280); `overflow-y: auto`; `white-space: pre-wrap`; `word-break: break-all`; border 1px solid `#1a3d1a` |

**Fix `#status` visibility (обязательно):**

```css
.status.info,
.status.error,
.status.success,
.status.warning {
  display: block;
}
```

(оставить существующие цвета; сейчас typed-классы **не** переопределяют `display: none` с `.status`.)

---

## 4. Logger API

Рекомендуемое размещение: функции в [`capybara-mint.js`](../../../../scripts/capybara-mint.js) (один файл оператора) **или** тонкий `capybara-mint-debug.js` до mint.js в script order. Default для MINT-06: **в `capybara-mint.js`**, чтобы не плодить файлы без нужды.

```text
appendMintDebug(level, message, detail?)
clearMintDebug()
```

- `level`: `info` | `ok` | `err`
- Строка в терминале: `[HH:MM:SS.mmm] LEVEL message` + optional detail на следующей строке / через ` | `
- Append в `#mintDebugTerminal` + `scrollTop = scrollHeight`
- Дублировать в `console` тем же текстом (без PK)
- **Mask:** никогда не писать `privateKey` / полный RPC URL с API key — только `hostname` RPC (например `rpc.ankr.com`)

Export: `globalThis.appendMintDebug` (для smoke/ручной проверки).

---

## 5. Инструментация `runCapyMint` / bind

Каждый шаг → `appendMintDebug` **до/после** await. Минимальный каталог:

| # | Когда | Level | Содержание |
|---|-------|-------|-------------|
| 1 | submit start | info | `mint submit` |
| 2 | после validate fail | err | validation message |
| 3 | config ok | info | `config ok address=0xFF50…` (короткий) |
| 4 | ethers present | info / err | CDN check |
| 5 | provider create | info | `rpc host=…` (не полный URL с ключом) |
| 6 | wallet ready | info | `wallet=0x…` (address only) |
| 7 | before mint | info | `amountWei=…` `to=0x…` `gasPrice=?` |
| 8 | optional | info | `estimateGas=…` если вызываем; при fail — err и продолжить/abort по политике: **логировать ошибку estimate, не глотать** |
| 9 | after `contract.mint` | ok/info | `tx.hash=0x…` |
| 10 | after `tx.wait` | ok | `receipt status=… gasUsed=…` |
| 11 | catch | err | `message`, `code`, короткий `data`/`reason` если есть; raw `String(error)` |
| 12 | finally | info | `busy=false` |

`onStatus` / `showMintStatus` **сохранить** для кратких UX-сообщений (после CSS fix они видны). Терминал — полный след; status — human one-liner.

При `form reset` (кнопка Очистить): `clearMintDebug()` опционально — **да**, очищать терминал на reset (зафиксировано).

---

## 6. Сценарии приёмки (для MINT-06 smoke)

| Сценарий | Ожидание |
|----------|----------|
| Нулевой MATIC / insufficient funds | status error **виден**; ≥1 `err` строка в терминале с insufficient funds / mapped RU |
| Bad / placeholder RPC | `err` в терминале (network/401/…) + status error; не «пустота» |
| Bad PK | validation или wallet err в status + terminal |
| execution reverted | `err` в терминале (`message` / `reason`) + краткий status error; сырой PK не пишется |
| Success (если есть gas+owner) | `ok` строки hash + receipt; status success |

---

## 7. Files to touch (impl only)

| File | Change |
|------|--------|
| `capybara-mint-v2.html` | DOM терминала; CSS matrix + `display:block` для `.status.*` |
| `capybara-mint.js` | logger + instrument `runCapyMint` / bind / reset |
| `README-mint.md` | секция Debug terminal (1 экран) |
| `capybara-mint-config.js` | **не** обязателен (кроме комментария, если нужно) |

**Не трогать:** `deploy.js`, `delpoy-family-token.js`, Solidity, packages/core.

---

## 8. Out of scope TECH

MetaMask; remote log sink; красивый ANSI-анимационный «дождь»; unit-тесты в mocha для DOM (ручной smoke достаточен); изменение RPC placeholder на секретный ключ в git.
