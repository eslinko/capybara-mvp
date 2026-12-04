# STORY-SCR-CAPY-MINT-05 — Matrix debug terminal: постановка (brief)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-05-matrix-terminal-brief`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T11:04:32Z) → [pipeline](../../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief/) · pkg-000016 · gate PASS
- **Depends:** MINT-01..04 Done
- **Blocks:** MINT-06 (после TECH)
- **Refs:** [VALIDATION-MINT-01-04-2026-10-12.md](VALIDATION-MINT-01-04-2026-10-12.md) §5 · [TECH-mint-matrix-debug-terminal.md](TECH-mint-matrix-debug-terminal.md) · [MINT-06](STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)
- **Execution skill:** `javascript-pro` (docs / product brief)

## Зачем простыми словами
Оператор жмёт Mint при **нулевом MATIC** (или битом RPC) и видит **пустоту**: нет ощущения, что система что‑то делает или упала. Нужна постановка на **Matrix-подобный терминал** под кнопками — зелёный моноширинный текст на чёрном — куда идёт **полный debug** всех шагов с блокчейном и ловля ошибок.

## Проблема (операторский факт + код)

1. **Симптом:** клик Mint → UI «молчит» (нет понятного лога / ошибки на экране).
2. **Контекст:** оператор знает, что на газ нет средств — ожидает явную ошибку gas / network, а не пустой экран.
3. **Verified root cause (частично):** `#status` остаётся `display: none` после `showMintStatus` — см. VALIDATION §5.1.
4. **Усилитель:** `POLYGON_RPC_URL` в config — placeholder без ключа; ошибки RPC/баланса уходят в catch, но невидимы.
5. **Пробел продукта:** нет append-only debug-панели под кнопками с полным следом взаимодействий.

## Цель постановки (не реализация)

Зафиксировать **что** должно появиться и **какие события** обязаны логироваться, чтобы MINT-06 и TECH имели однозначный контракт. Код в этой story **не** пишется.

## Scope
- Описать UX-контракт Matrix-терминала (место, вид, поведение).
- Каталог событий / уровней лога для blockchain path.
- Критерии приёмки brief (наблюдаемость), без привязки к конкретным CSS class names кроме целевых id из TECH (можно ссылаться как «целевой id»).
- Handoff: TECH документ + story MINT-06.
- Явно включить требование: краткий `#status` снова **видим** (или эквивалент), плюс полный след в терминале.

## Acceptance Criteria (brief)
- [x] Документирован сценарий «нулевой MATIC / RPC fail → оператор видит причину в терминале (и краткий status)»
- [x] Зафиксирован UX: терминал **под** кнопками Mint/Очистить; mono green-on-black; scroll; не перекрывает форму
- [x] Каталог обязательных log-событий (connect → wallet → mint → wait → error) согласован
- [x] Запрет логировать сырой private key
- [x] Ссылки: VALIDATION §5, TECH (после написания), MINT-06
- [x] Эта story не меняет runtime-файлы

Контракт постановки (без кода): [TECH-mint-matrix-debug-terminal.md](TECH-mint-matrix-debug-terminal.md) — UX §2–§3, уровни и маска PK §4, каталог §5, сценарии §6 (включая revert). VALIDATION §5 — причина пустого экрана. MINT-06 Depends = эта story + TECH.

## Вне scope
- Реализация DOM/CSS/JS (MINT-06)
- MetaMask / серверный logger / CI Playwright
- Смена модели auth (PK textarea остаётся)
- «Починить» gas баланс кошелька

## Точки в коде (контекст, не edit)
- `capybara/scripts/capybara-mint-v2.html` — `#status`, `.button-group`
- `capybara/scripts/capybara-mint.js` — `runCapyMint`, `showMintStatus`, `mapMintError`
- `capybara/scripts/capybara-mint-config.js` — RPC placeholder

## Subtasks (постановка)

### t01 — Проблема и сценарии отказа
- **Цель:** зафиксировать operator pain и 3–5 сценариев (no MATIC, bad RPC, bad PK, revert, success).
- **AC/DoD:**
  - [x] Таблица сценарий → ожидаемое поведение терминала/status в brief (этот файл или TECH §scenarios)
  - [x] Ссылка на VALIDATION §5
- **Out:** код
- **Проверка:** peer read

### t02 — UX-контракт Matrix-терминала
- **Цель:** где стоит, как выглядит, scroll/clear.
- **AC/DoD:**
  - [x] Позиция: сразу под `.button-group` (до или вместо текущего ощущения «пустоты»; `#status` рядом/выше терминала — уточнить в TECH)
  - [x] Визуал: чёрный фон, зелёный mono, max-height + overflow auto
  - [x] Поведение: append-only по клику Mint; опц. clear при reset формы
- **Out:** финальные px (могут быть в TECH)
- **Проверка:** один абзац UX без противоречий

### t03 — Каталог событий blockchain debug
- **Цель:** полный список строк, которые обязаны появиться.
- **AC/DoD:**
  - [x] Минимум: start submit, config present, RPC host (без API key), provider connect, wallet address, amountWei, (estimateGas если будет), tx sent/hash, wait, receipt summary, catch full error fields
  - [x] Levels: `info` / `ok` / `err` (имена зафиксировать)
- **Out:** реализация logger
- **Проверка:** checklist для MINT-06 t03

### t04 — AC brief + handoff TECH / MINT-06
- **Цель:** закрыть постановку и открыть техпроход.
- **AC/DoD:**
  - [x] Story AC brief отмечены
  - [x] TECH файл существует и ссылается на этот brief
  - [x] MINT-06 Depends = эта story + TECH
- **Out:** runtime
- **Проверка:** links resolve

## Validation Gate
- [x] Brief + TECH linked; no runtime diffs from this story
**Validated:** PASS 2026-10-12T11:04:32Z · docs-only · runtime not edited
