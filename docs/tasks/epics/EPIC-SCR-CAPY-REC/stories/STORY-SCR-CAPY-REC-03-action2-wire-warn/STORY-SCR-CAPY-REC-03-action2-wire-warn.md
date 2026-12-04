# STORY-SCR-CAPY-REC-03 — Action 2 wire + WARN/TTY for journal-trust

## Meta
- **Key:** `STORY-SCR-CAPY-REC-03-action2-wire-warn`
- **Epic:** `EPIC-SCR-CAPY-REC`
- **Status:** 🟢 Done (P3 2026-10-20T11:55:46Z)
- **Depends:** REC-02
- **Blocks:** REC-04
- **Interview:** [INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md](../../../../backlog-stories/capybara-rec/INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md) · **Q4 = A locked 2026-10-20**
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-rec/STORY-SCR-CAPY-REC-03-action2-wire-warn.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-rec/STORY-SCR-CAPY-REC-03-action2-wire-warn.md`
- **Package:** `pkg-000033-20261020-capy-rec-03-action2-wire-warn`

Core stays CommonJS. Do not mix ESM. USER-MANUAL stays in REC-04. Do not edit `confirmPayment.js`.

## Interview lock (этот story)

| Q | Решение | Следствие |
|---|---------|-----------|
| **Q4 = A** | Только WARN | Без отдельного TTY «доверяю журналу» |

## Зачем
Action 2 передаёт режим в engine; оператор видит, что цепь не сверялась.

## Scope
- [`DailyPaymentsAction.js`](../../../../../packages/core/src/actions/DailyPaymentsAction.js): передать effective reconcile mode / не тащить API key в journal path.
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

## Task queue (pkg-000033)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-pass-mode-into-reconcile](task-scr-capybara-t01-pass-mode-into-reconcile/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-format-journal-source-line](task-scr-capybara-t02-format-journal-source-line/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-no-extra-journal-tty](task-scr-capybara-t03-no-extra-journal-tty/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-unit-journal-warn](task-scr-capybara-t04-unit-journal-warn/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-20T11:55:46Z · npm test 209 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-REC-03-action2-wire-warn.md](story-acceptance-gate-STORY-SCR-CAPY-REC-03-action2-wire-warn.md)
