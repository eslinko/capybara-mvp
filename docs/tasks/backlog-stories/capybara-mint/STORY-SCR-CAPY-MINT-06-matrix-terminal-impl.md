# STORY-SCR-CAPY-MINT-06 — Matrix debug terminal: реализация

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-06-matrix-terminal-impl`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T11:16:13Z) · pkg-000017 · gate PASS
- **Depends:** MINT-05, [TECH-mint-matrix-debug-terminal.md](TECH-mint-matrix-debug-terminal.md)
- **Refs:** [VALIDATION §5](VALIDATION-MINT-01-04-2026-10-12.md) · [MINT-05 brief](STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Сделать то, что описано в постановке и TECH: под кнопками — Matrix-терминал с полным debug blockchain; починить невидимый `#status`; при нулевом MATIC оператор **видит** ошибку gas/network в терминале, а не пустоту.

## Scope
- Исполнить [TECH-mint-matrix-debug-terminal.md](TECH-mint-matrix-debug-terminal.md) без отклонений по DOM id / CSS fix / logger API / каталогу событий.
- HTML: `#mintDebugTerminal` под кнопками; CSS matrix + `display:block` для `.status.info|error|success|warning`.
- JS: `appendMintDebug` / `clearMintDebug`; инструментировать `runCapyMint` + bind/reset.
- README-mint: короткая секция Debug terminal.
- **Не** трогать Hardhat deploy / family-token / Solidity / MetaMask.

## Acceptance Criteria
- [x] Терминал виден под `.button-group`; mono green-on-black; scroll при переполнении
- [x] Каждый Mint submit пишет ≥ стартовую строку в терминал; ошибки catch/validation тоже
- [x] При симуляции/реальном `insufficient funds` (или RPC fail) оператор видит `err` в терминале **и** видимый `#status` error (не пустой экран)
- [x] `.status.info|error|success` имеют `display: block` (fix CSS gap VALIDATION §5.1)
- [x] Private key не появляется в тексте терминала
- [x] `deploy.js` / `delpoy-family-token.js` без diff
- [x] README-mint упоминает debug terminal

## Вне scope
- Замена PK на MetaMask
- Коммит API-ключа RPC
- CI browser E2E
- Рефактор за пределы TECH file list

## Точки в коде (ожидаемые)
- `capybara/scripts/capybara-mint-v2.html`
- `capybara/scripts/capybara-mint.js`
- `capybara/scripts/README-mint.md`

## Subtasks (технические)

### t01 — DOM + CSS Matrix terminal + status visibility
- **Цель:** разметка `#mintDebugTerminal` под кнопками; matrix CSS; fix `.status.* { display: block }`.
- **AC/DoD:**
  - [x] HTML по TECH §2 (допуск: status сразу над терминалом)
  - [x] CSS по TECH §3
  - [x] Без изменения полей формы / script order ethers→config→mint
- **Где:** `capybara-mint-v2.html`
- **Out:** logger JS
- **Проверка:** open page — чёрный блок под кнопками пустой; вручную в DevTools снять `display:none` не требуется для `.status.error` после class set

### t02 — Logger API `appendMintDebug` / `clearMintDebug`
- **Цель:** append-only лог + mask PK/RPC key.
- **AC/DoD:**
  - [x] API как TECH §4; export на `globalThis`
  - [x] Timestamp + level; auto-scroll
  - [x] `clearMintDebug` на form `reset`
- **Где:** `capybara-mint.js`
- **Out:** instrument всех шагов (t03)
- **Проверка:** в консоли `appendMintDebug('info','ping')` → строка в `#mintDebugTerminal`

### t03 — Instrument `runCapyMint` / bind (каталог TECH §5)
- **Цель:** полный blockchain debug + ловля ошибок.
- **AC/DoD:**
  - [x] Все пункты каталога 1–12 (estimateGas — если добавлен; иначе явно skip с комментарием «not called»)
  - [x] catch пишет message/code/reason в терминал **и** сохраняет `onStatus` error
  - [x] wallet только address; RPC только host
- **Где:** `capybara-mint.js`
- **Out:** deploy scripts
- **Проверка:** submit с заведомо плохим RPC/ключом → visible err lines

### t04 — Status visibility regression check
- **Цель:** закрыть VALIDATION §5.1.
- **AC/DoD:**
  - [x] После submit с validation error `#status` geometrically visible (`getComputedStyle.display === 'block'`)
  - [x] Не ломает success HTML (ссылка explorer)
- **Где:** CSS + smoke
- **Out:** —
- **Проверка:** DevTools computed style на `#status` после error

### t05 — Smoke AC: zero MATIC / RPC fail ≠ пустота
- **Цель:** operator scenario из brief.
- **AC/DoD:**
  - [x] Checklist: terminal has err; status visible; button re-enabled after finally
  - [x] Note в gate / acceptance: дата smoke
- **Где:** manual
- **Out:** автотесты браузера
- **Проверка:** screenshot optional

### t06 — README-mint § Debug terminal
- **Цель:** оператор знает, куда смотреть.
- **AC/DoD:**
  - [x] 5–10 строк: где терминал, что логируется, что PK не пишется, status+terminal
  - [x] Ссылка на TECH опциональна (internal backlog)
- **Где:** `capybara/scripts/README-mint.md`
- **Out:** —
- **Проверка:** link from USER-MANUAL всё ещё валиден

## Validation Gate
- [x] TECH §6 scenarios covered by smoke notes
- [x] `cd capybara && npm test` — no regression (mint UI not in mocha; suite still green)
- [x] deploy/family scripts untouched
**Validated:** PASS 2026-10-12T11:16:13Z · npm test 147 passing
