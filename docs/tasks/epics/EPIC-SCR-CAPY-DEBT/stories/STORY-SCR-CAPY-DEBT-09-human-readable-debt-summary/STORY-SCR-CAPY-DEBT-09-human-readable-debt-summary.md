# STORY-SCR-CAPY-DEBT-09 — Human-readable debt summary (action 6)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-11-09T13:52:34Z)
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) FR-09 (сводка), FR-10 (карточка)
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md`](../../../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) · [`00-overview.md`](../../../../../architecture/01-child-debt-accounting/00-overview.md)
- **UX / method SSOT:** [`../../../../../analysis/analysis-tristan-debt-summary-cli-2026-11-09.md`](../../../../../analysis/analysis-tristan-debt-summary-cli-2026-11-09.md) §0 · [`../../../../../analysis/analysis-tristan-debt-remainder-method-2026-11-09.md`](../../../../../analysis/analysis-tristan-debt-remainder-method-2026-11-09.md)
- **Depends:** DEBT-01…08
- **Blocks:** оператор видит удобоваримую таблицу остатков без ручной сборки из JSON
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md`
- **Package:** `pkg-000043-20261109-capy-debt-09-human-readable-debt-summary`

Modules stay CommonJS. Do not change `projectDebtRemainder`. Do not change the DEBT-08 stdout JSON line. Do not mute the logger.

## Scope
- После успешного `CAPYBARA_ACTION=6` + `CAPYBARA_DEBT_OP=summary|show`:
  - **stdout:** без изменения DEBT-08 — ровно одна JSON-строка;
  - **stderr:** компактный human-блок (UTF-8), формат как analysis summary-cli §0.
- Human-блок `summary`: заголовок `child` + `outstanding_human`; явно `read-only` / `confirmed: false`; таблица колонок `debt_id | comment | original | settled | remainder` в human (`… CAPY`); при непустых — короткие флаги overdue / pending / sanctions / unresolvedClosures.
- Human-блок `show`: та же идея для одной карточки (+ `remainder_human` / comment).
- Обогатить `cardFor`: `original_human`, `settled_human`, `fines_human`, `forgiven_human` через `formatRawAmount` (и JSON, и таблица).
- Алгоритм остатка не дублировать — только `projectDebtRemainder` / существующий payload.
- USER-MANUAL § действие 6: оператор читает human на stderr; скрипты — JSON на stdout; ссылка на summary-cli analysis как UX-эталон.
- Unit + CLI: stderr содержит итого/`debtId`; stdout по-прежнему валидный JSON.

## Out of scope
- Новый HTTP/сервис/БД; смена `projectDebtRemainder`.
- Mute всего Logger / снятие WARN «БОЕВОЙ РЕЖИМ» (достаточно явной строки read-only в human-блоке).
- `CAPYBARA_DEBT_FORMAT` / иные env переключатели вывода.
- HTML / TUI / цветные дашборды.
- Переписывание исторических analysis-.md.
- Правки payment actions 2/3/4.

## Acceptance Criteria
- [x] `cardFor` отдаёт `original_human`, `settled_human`, `fines_human`, `forgiven_human` (+ существующий `remainder_human`)
- [x] `summary` CLI: stdout — один JSON `op=summary`; stderr — human с `outstanding_human` и строками по каждому `debtId`
- [x] `show` CLI: stdout — один JSON `op=show`; stderr — human по одной карточке
- [x] Human-таблица колонок соответствует analysis summary-cli §0 (debt_id, comment, original, settled, remainder в CAPY)
- [x] Human-блок содержит read-only / confirmed false (не подразумевает transfer)
- [x] USER-MANUAL § действие 6 обновлён: dual stdout/stderr + ссылка на summary-cli analysis
- [x] Unit format + CLI stdout/stderr asserts green; story gate PASS

## Точки в коде
- `packages/core/src/actions/DebtLedgerAction.js` — `cardFor` / summary / show
- `packages/core/src/debt/debtAmount.js` — `formatRawAmount`
- Новый хелпер формата (например `packages/core/src/debt/debtStatusHuman.js`) или рядом с action
- `cli/capybara.js` — после JSON emit: human → `process.stderr`
- `docs/manuals/USER-MANUAL.md` § действие 6
- `capybara/tests/unit/` — format + stderr/stdout

## Dependencies
DEBT-01…08 Done.

## Task queue (pkg-000043)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-card-human-amounts](task-scr-capybara-t01-card-human-amounts/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-format-human-block](task-scr-capybara-t02-format-human-block/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-cli-stderr-emit](task-scr-capybara-t03-cli-stderr-emit/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-docs-stderr-stdout](task-scr-capybara-t04-docs-stderr-stdout/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-tests-and-story-gate](task-scr-capybara-t05-tests-and-story-gate/README.md) | 🟢 Done |

## Validation Gate
- [x] Unit: card humans + human-block format
- [x] CLI: stdout JSON + stderr human for summary/show
- [x] Docs AC checked
- [x] Story acceptance gate PASS

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md)
