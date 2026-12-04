# STORY-SCR-CAPY-MINT-06 — Matrix debug terminal: реализация

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-06-matrix-terminal-impl`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T11:16:13Z)
- **Depends:** MINT-05, [TECH-mint-matrix-debug-terminal.md](../../../../backlog-stories/capybara-mint/TECH-mint-matrix-debug-terminal.md)
- **Refs:** [VALIDATION §5](../../../../backlog-stories/capybara-mint/VALIDATION-MINT-01-04-2026-10-12.md) · [MINT-05 brief](../../../../backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md`
- **Package:** `pkg-000017-20261012-capy-mint-06-impl`

## Зачем простыми словами
Сделать то, что описано в постановке и TECH: под кнопками — Matrix-терминал с полным debug blockchain; починить невидимый `#status`; при нулевом MATIC оператор **видит** ошибку gas/network в терминале, а не пустоту.

## Scope
- Исполнить [TECH-mint-matrix-debug-terminal.md](../../../../backlog-stories/capybara-mint/TECH-mint-matrix-debug-terminal.md) без отклонений по DOM id / CSS fix / logger API / каталогу событий.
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

## Task queue (pkg-000017)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-dom-css-matrix-terminal](task-scr-capybara-t01-dom-css-matrix-terminal/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-logger-api](task-scr-capybara-t02-logger-api/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-instrument-run-capy-mint](task-scr-capybara-t03-instrument-run-capy-mint/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-status-visibility](task-scr-capybara-t04-status-visibility/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-smoke-zero-matic](task-scr-capybara-t05-smoke-zero-matic/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-readme-debug-terminal](task-scr-capybara-t06-readme-debug-terminal/README.md) | ✅ Done |

## Validation Gate
- [x] TECH §6 scenarios covered by smoke notes
- [x] `cd capybara && npm test` — no regression (mint UI not in mocha; suite still green)
- [x] deploy/family scripts untouched
**Validated:** PASS 2026-10-12T11:16:13Z · npm test 147 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md](story-acceptance-gate-STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)
