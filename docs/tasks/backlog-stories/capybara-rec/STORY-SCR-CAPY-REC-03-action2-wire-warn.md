# STORY-SCR-CAPY-REC-03 — Action 2 wire + WARN/TTY for journal-trust

## Meta
- **Key:** `STORY-SCR-CAPY-REC-03-action2-wire-warn`
- **Epic:** `EPIC-SCR-CAPY-REC`
- **Status:** 🟢 Done (P3 2026-10-20T11:55:46Z) · pkg-000033 · gate PASS
- **Depends:** REC-02
- **Blocks:** REC-04
- **Interview:** **Q4 = A** locked 2026-10-20
- **Execution skill:** `javascript-pro`

## Interview lock (этот story)

| Q | Решение | Следствие |
|---|---------|-----------|
| **Q4 = A** | Только WARN | Без отдельного TTY «доверяю журналу» |

## Зачем
Action 2 передаёт режим в engine; оператор видит, что цепь не сверялась.

## Scope
- [`DailyPaymentsAction.js`](../../../packages/core/src/actions/DailyPaymentsAction.js): передать effective reconcile mode / не тащить API key в journal path.
- `formatReconcileSourceLine`: ветка `journal` — текст вроде «сверка по журналу (цепь не сканировалась; риск ручных tx на операторе)».
- Лог `reconcileSource` в payment journal metadata если уже пишется source.
- Pay TTY confirm (существующий) без второго journal-TTY.

## Acceptance Criteria
- [x] Q4 = A зафиксирован
- [x] Action 2 на journal mode не стартует blockscan
- [x] WARN/line для source=journal (риск на операторе)
- [x] Нет лишнего TTY только ради journal
- [x] Existing pay confirm flow не сломан

## Вне scope
- Docs polish (REC-04)
- Изменение daily rate / wallet selection

## Точки в коде
- `DailyPaymentsAction.js`
- `confirmPayment.js` (±)
- unit daily-payments / formatReconcileSourceLine tests

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Pass mode into reconcile | Из config в `reconcileDailyPayments` |
| t02 | formatReconcileSourceLine journal | Нейтральный риск-текст (Q4=A) |
| t03 | No extra TTY | Не добавлять journal-only confirm |
| t04 | Unit WARN | Mock logger; source=journal |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-20T11:55:46Z · npm test 209 passing
