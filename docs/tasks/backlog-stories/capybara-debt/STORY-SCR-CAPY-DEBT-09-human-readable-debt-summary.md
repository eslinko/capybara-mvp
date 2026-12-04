# STORY-SCR-CAPY-DEBT-09 — Human-readable debt summary (action 6)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-11-09T13:52:34Z) · pkg-000043 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md)
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) FR-09 (сводка), FR-10 (карточка)
- **Architecture:** [`../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md`](../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) · [`00-overview.md`](../../architecture/01-child-debt-accounting/00-overview.md)
- **UX / method SSOT:** [`../../analysis/analysis-tristan-debt-summary-cli-2026-11-09.md`](../../analysis/analysis-tristan-debt-summary-cli-2026-11-09.md) §0 · [`../../analysis/analysis-tristan-debt-remainder-method-2026-11-09.md`](../../analysis/analysis-tristan-debt-remainder-method-2026-11-09.md)
- **Depends:** DEBT-01…08 (Done)
- **Blocks:** оператор видит удобоваримую таблицу остатков без ручной сборки из JSON
- **Execution skill:** `javascript-pro`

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

## Verified current state (2026-11-09)
- DEBT-08 Done: `cli/capybara.js` пишет `JSON.stringify(result)` в stdout только для `summary`/`show`.
- Payload: `outstanding_human`, `remainder_human`, `journalPath`, `comment`; **нет** `original_human` / `settled_human`.
- Logger info/warn идёт в тот же stdout (`console.log`) рядом с JSON — оператор вручную вырезает JSON и собирает таблицу (факт: [`analysis-tristan-debt-summary-cli-2026-11-09.md`](../../analysis/analysis-tristan-debt-summary-cli-2026-11-09.md)).
- UX-эталон таблицы: summary-cli §0 (Tristan 11 838.89 = 9 438.89 + 2 400).

## Canonical rules (implement)

| Layer | Rule |
|-------|------|
| Math | Только существующий summary/show payload / `projectDebtRemainder` |
| stdout | Один JSON (DEBT-08 контракт не ломать) |
| stderr | Human-блок после успешного read; не смешивать с JSON-строкой |
| Card humans | `formatRawAmount` для original/settled/fines/forgiven/remainder |
| Copy | Явно read-only / `confirmed: false` в human-блоке |
| Docs | USER-MANUAL: stderr = человек, stdout = скрипты |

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

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Card human amounts | В `cardFor`: `original_human` / `settled_human` / `fines_human` / `forgiven_human` через `formatRawAmount`; unit. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md); remainder method |
| t02 | Format human block | Хелпер текста для `summary` (таблица §0) и `show` (одна карточка); read-only строка. **Arch:** summary-cli analysis §0; [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) |
| t03 | CLI stderr emit | После успешного JSON `summary`/`show` — `process.stderr.write(human)`; stdout JSON не менять. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) reads |
| t04 | Docs | USER-MANUAL §6: human на stderr, JSON на stdout; ссылка на [`analysis-tristan-debt-summary-cli-2026-11-09.md`](../../../analysis/analysis-tristan-debt-summary-cli-2026-11-09.md). **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) |
| t05 | Tests + gate | Unit format (Tristan-подобные цифры); CLI: stdout parsable JSON + stderr содержит итого/`debtId`; AC / gate. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify |

## Validation Gate
- [x] Unit: card humans + human-block format
- [x] CLI: stdout JSON + stderr human for summary/show
- [x] Docs AC checked
- [x] Story acceptance gate PASS
