## Task workspace — `task-scr-capybara-t04-docs-remainder-canon`

- Story: [`../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md`](../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md)
- Prerequisite: DEBT-01…07 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000042-20261109-capy-debt-08-programmatic-debt-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-08 · t04  
**Scaffolded:** 2026-11-09T12:08:24Z
**Closed:** 2026-11-09T12:14:37Z  
---

## Task: Docs remainder canon

### Цель
В USER-MANUAL § действие 6 зафиксировать канон проверки остатка: `summary`/`show` и JSON в stdout. Пример запускается из корня DOGEstonia с `gfl_reality` и кошельком. Ссылка на analysis — эталон метода.

### Code Facts
- Рабочее дерево USER-MANUAL содержит незакоммиченную правку предложений про `CAPY_RECONCILE=blockscan`.
- Править только раздел действия 6. Файл целиком не откатывать и эту правку не принимать в коммит.
- Ручное чтение NDJSON не требуется для вердикта остатка.

### AC/DoD
- [x] USER-MANUAL § действие 6 обновлён: канон проверки остатка + пример + ссылка на analysis

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`
- Ссылка: `capybara/docs/analysis/analysis-tristan-debt-remainder-method-2026-11-09.md`

### Out of scope
- Предложения про blockscan. LOGGING.md и ARCHITECTURE.md, если раздел 6 их не требует.

### Проверка
В действии 6 есть пример `summary`/`show`, cwd = корень DOGEstonia, и ссылка на analysis.
