## Task workspace — `task-scr-capybara-t04-docs-stderr-stdout`

- Story: [`../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md`](../STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md)
- Prerequisite: DEBT-01…08 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000043-20261109-capy-debt-09-human-readable-debt-summary`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-09 · t04  
**Scaffolded:** 2026-11-09T13:22:39Z  
---

## Task: Docs stderr and stdout

### Цель
В USER-MANUAL § действие 6 разделить каналы: оператор читает human на stderr, скрипты читают JSON на stdout. Ссылка на summary-cli analysis — UX-эталон.

### Code Facts
- Рабочее дерево USER-MANUAL содержит незакоммиченную правку предложений про `CAPY_RECONCILE=blockscan`.
- Править только раздел действия 6. Файл целиком не откатывать и эту правку не принимать в коммит.
- Файлы analysis не переписывать.

### AC/DoD
- [x] USER-MANUAL § действие 6 обновлён: dual stdout/stderr + ссылка на summary-cli analysis

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`
- Ссылка: `capybara/docs/analysis/analysis-tristan-debt-summary-cli-2026-11-09.md`

### Out of scope
- Предложения про blockscan. Переписывание analysis-.md.

### Проверка
В действии 6 сказано, какой канал для человека и какой для скрипта, и есть ссылка на summary-cli analysis.
