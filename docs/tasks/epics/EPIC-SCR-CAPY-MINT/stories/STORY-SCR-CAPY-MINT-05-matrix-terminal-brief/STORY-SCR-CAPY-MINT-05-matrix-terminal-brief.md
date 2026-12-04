# STORY-SCR-CAPY-MINT-05 — Matrix debug terminal: постановка (brief)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-05-matrix-terminal-brief`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T11:04:32Z)
- **Depends:** MINT-01..04 Done
- **Blocks:** MINT-06 (после TECH)
- **Refs:** [VALIDATION-MINT-01-04-2026-10-12.md](../../../../backlog-stories/capybara-mint/VALIDATION-MINT-01-04-2026-10-12.md) §5 · [TECH-mint-matrix-debug-terminal.md](../../../../backlog-stories/capybara-mint/TECH-mint-matrix-debug-terminal.md)
- **Execution skill:** `javascript-pro` (docs / product brief)
- **source:** `backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md`
- **Package:** `pkg-000016-20261012-capy-mint-05-brief`

## Зачем простыми словами
Оператор жмёт Mint при **нулевом MATIC** (или битом RPC) и видит **пустоту**: нет ощущения, что система что‑то делает или упала. Нужна постановка на **Matrix-подобный терминал** под кнопками — зелёный моноширинный текст на чёрном — куда идёт **полный debug** всех шагов с блокчейном и ловля ошибок.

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

## Вне scope
- Реализация DOM/CSS/JS (MINT-06)
- MetaMask / серверный logger / CI Playwright
- Смена модели auth (PK textarea остаётся)
- «Починить» gas баланс кошелька

## Точки в коде (контекст, не edit)
- `capybara/scripts/capybara-mint-v2.html` — `#status`, `.button-group`
- `capybara/scripts/capybara-mint.js` — `runCapyMint`, `showMintStatus`, `mapMintError`
- `capybara/scripts/capybara-mint-config.js` — RPC placeholder

## Task queue (pkg-000016)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-failure-scenarios](task-scr-capybara-t01-failure-scenarios/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-matrix-ux-contract](task-scr-capybara-t02-matrix-ux-contract/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-blockchain-event-catalog](task-scr-capybara-t03-blockchain-event-catalog/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-brief-handoff-tech](task-scr-capybara-t04-brief-handoff-tech/README.md) | ✅ Done |

## Validation Gate
- [x] Brief + TECH linked; no runtime diffs from this story
**Validated:** PASS 2026-10-12T11:04:32Z · docs-only · runtime not edited  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md](story-acceptance-gate-STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md)
