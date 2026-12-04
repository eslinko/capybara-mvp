# STORY-SCR-CAPY-DEBT-08 — Programmatic debt status (action 6 summary/show)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-08-programmatic-debt-status`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-11-09T12:14:37Z) · pkg-000042 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-08-programmatic-debt-status/STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md)
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) FR-09 (сводка), FR-10 (карточка), AC-25
- **Architecture:** [`../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md`](../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) · [`00-overview.md`](../../architecture/01-child-debt-accounting/00-overview.md)
- **Incident / method SSOT:** [`../../analysis/analysis-tristan-debt-remainder-method-2026-11-09.md`](../../analysis/analysis-tristan-debt-remainder-method-2026-11-09.md)
- **Depends:** DEBT-01…07 (Done)
- **Blocks:** operator/agent «сколько осталось» без ручного разбора NDJSON
- **Execution skill:** `javascript-pro`

## Scope
- Для `CAPYBARA_ACTION=6` + `CAPYBARA_DEBT_OP=summary|show`: после успешного execute CLI печатает **один** machine-readable JSON-объект в **stdout** (стабильный контракт для скриптов/агентов). Logger success-line **не** заменяет этот вывод.
- Алгоритм остатка — существующий `projectDebtRemainder` / `cardFor` (не дублировать формулу в CLI).
- Обогатить payload под метод analysis:
  - `amount_unit: "token_raw"`;
  - raw: `remainder` / `outstanding` (и поля card: original/fines/settled/forgiven);
  - parallel human: `remainder_human` / `outstanding_human` (+ при необходимости human для card amounts) через `formatRawAmount` + token decimals;
  - на карточке — `comment` (или `reason`) с события `create`;
  - `journalPath` (реальный путь NDJSON ребёнка) + `scope` / режим (`CAPY_MODE`);
  - `summary.outstanding` = сумма `card.remainder` по долгам (как analysis §7).
- USER-MANUAL § действие 6: канонический способ «сколько осталось» = `summary`/`show` + JSON stdout; пример из корня DOGEstonia с `gfl_reality` + wallet; ссылка на analysis как эталон метода; не требовать ручного чтения NDJSON для вердикта остатка.
- Unit: shape payload summary/show; CLI/integration: stdout содержит парсируемый JSON с ожидаемым remainder на mock-fixture (тот же алгоритм, что Tristan analysis).

## Out of scope
- Новый HTTP/сервис/БД; смена формулы `projectDebtRemainder`.
- On-chain как SSOT остатка долга.
- Правки payment actions 2/3/4.
- Mute всех logger-строк (достаточно гарантировать один парсируемый JSON в stdout).
- Новый `CAPYBARA_DEBT_OP` (использовать существующие `summary` / `show`).

## Verified current state (2026-11-09)
- Projection: `packages/core/src/debt/debtProjection.js` — `projectDebtRemainder` = original + fines − settled − forgiven; intent/pending zero-delta.
- Reads: `DebtLedgerAction.summary` / `show` / `cardFor` возвращают объект с raw remainder; unit-тесты вызывают action напрямую и видят результат.
- CLI gap: `CapybaraRouter.route` логирует `completed successfully` и `return result`, но `cli/capybara.js` результат **не** печатает → оператор в TTY не видит сводку.
- Manual уже документирует `summary`/`show` без confirm, но не фиксирует JSON stdout / human поля / journalPath.
- Analysis Tristan: ручной NDJSON → raw/1e8 → проекция → сумма по debt_id; CLI в той сессии не запускался именно из‑за отсутствия видимого контракта вывода.

## Canonical rules (implement)

| Layer | Rule |
|-------|------|
| Ops | Только `summary` и `show` (read, no confirm) |
| Math | Только `projectDebtRemainder` / существующий `cardFor` aggregation |
| Units | Journal/card raw + `amount_unit: token_raw`; human = `formatRawAmount` |
| CLI stdout | Ровно один JSON object на успешный read (после execute); stderr/logger отдельно |
| Scope | Тот же debt journal path/scope, что writer (mode--chain--token--pool) |
| Docs | USER-MANUAL: summary/show = канон проверки остатка; cwd = корень DOGEstonia |

## Acceptance Criteria
- [x] `CAPYBARA_DEBT_OP=summary` через CLI печатает JSON со `op: "summary"`, `outstanding` (raw), `outstanding_human`, `debts[]`, `journalPath`, `amount_unit`
- [x] `CAPYBARA_DEBT_OP=show` через CLI печатает JSON со `op: "show"`, `card.remainder` / `remainder_human`, `comment` с create, `journalPath`
- [x] Human = format raw при текущих decimals (CAPY 8 → как analysis: `943889000000` → `9438.89`)
- [x] `outstanding` = Σ `debts[].remainder` (bigint-safe)
- [x] Мутации action 6 не обязаны менять формат вывода в этой стори (достаточно read ops)
- [x] USER-MANUAL § действие 6 обновлён: канон проверки остатка + пример + ссылка на analysis
- [x] Unit + CLI/stdout assert green; story gate PASS

## Точки в коде
- `cli/capybara.js` — emit JSON result для read ops (или общий print result action 6 reads)
- `packages/core/src/CapybaraRouter.js` — сохранить/пробросить result (если emit в CLI)
- `packages/core/src/actions/DebtLedgerAction.js` — `cardFor` / `summary` / `show` enrichment
- `packages/core/src/debt/debtAmount.js` — `formatRawAmount`
- `docs/manuals/USER-MANUAL.md` § действие 6
- `capybara/tests/unit/` — payload shape + stdout JSON

## Dependencies
DEBT-01…07 Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | CLI emit JSON | После успешного `summary`/`show` — один JSON в stdout; не терять result в `route`/`main`. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) reads |
| t02 | Enrich card | `comment` с create; raw + `*_human`; `amount_unit`. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md); analysis §4–§5 |
| t03 | Enrich summary | `outstanding_human`, `journalPath`, scope/mode; сумма remainder. **Arch:** analysis §7; FR-09 |
| t04 | Docs | USER-MANUAL §6: канон «сколько осталось», cwd, пример `summary`/`show`, ссылка на analysis. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) |
| t05 | Tests + gate | Unit shape; CLI/stdout JSON remainder на fixture; AC / gate. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify |

## Validation Gate
- [x] Unit: enriched summary/show payload
- [x] CLI/stdout: parsable JSON + expected remainder on fixture
- [x] Docs AC checked
- [x] Story acceptance gate PASS
