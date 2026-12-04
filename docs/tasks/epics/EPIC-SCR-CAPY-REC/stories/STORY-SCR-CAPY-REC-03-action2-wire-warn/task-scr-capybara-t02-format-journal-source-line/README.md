## Task workspace — `task-scr-capybara-t02-format-journal-source-line`

- Story: [`../STORY-SCR-CAPY-REC-03-action2-wire-warn.md`](../STORY-SCR-CAPY-REC-03-action2-wire-warn.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000033-20261020-capy-rec-03-action2-wire-warn`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog REC-03 · t02  
**Scaffolded:** 2026-10-20T11:52:10Z  
**Closed:** 2026-10-20T11:55:46Z  
---

## Task: formatReconcileSourceLine journal

### Цель
Нейтральный риск-текст (Q4=A).

### Interview lock
Q4=A: WARN only. No extra TTY.

### Code Facts
- `formatReconcileSourceLine` returns the indexer line, the indexer-error line, or `Indexer API key не задан — сверка через полный скан RPC (медленно)`. `'journal'` currently falls through to that last sentence.
- Add the journal branch before the fallback. Text: `сверка по журналу (цепь не сканировалась; риск ручных tx на операторе)`. Do not change the three existing strings.
- The call site is `logger.info` for every source. For `reconcileSource === 'journal'`, emit the line once with `logger.warn`. Indexer and blockscan stay `logger.info`.

### AC/DoD
- [x] Journal source line names the journal and the operator risk
- [x] That line is a WARN, not a second info line
- [x] Existing indexer and blockscan strings stay

### Где менять
- `capybara/packages/core/src/actions/DailyPaymentsAction.js`

### Out of scope
- Docs polish (REC-04)
- Изменение daily rate / wallet selection

### Проверка
Unit in t04. `cd capybara && npm test` at P3.
