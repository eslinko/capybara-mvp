## Task workspace — `task-scr-capybara-t06-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
- Prerequisite: t01–t05 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-09-28T14:00:07Z)  
**Wave:** `pkg-000009-20260928-capy-act-02-journal`  
**Skill declared:** javascript-pro  
**Decision Ref:** All Story AC · [`story-acceptance-gate-STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../story-acceptance-gate-STORY-SCR-CAPY-ACT-02-journal-activity-events.md)  
---

## Task: verify — story acceptance gate STORY-SCR-CAPY-ACT-02

### Цель
Закрыть story gate: все AC PASS с evidence; acceptance-verification; `--verify --check-dates`; `npm test`.

### Факты из кода
- Gate scaffold PENDING: [`story-acceptance-gate-STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../story-acceptance-gate-STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
- Package: `pkg-000009-20260928-capy-act-02-journal.yaml`

### AC/DoD
- [x] (P0) All 5 backlog AC PASS in gate with evidence.
- [x] (P0) acceptance-verification file with live `--print-utc-now` stamp.
- [x] (P0) `--project capybara --verify` + `--check-dates` ok.
- [x] (P0) `cd capybara && npm test` PASS.

### Где менять код
- gate + acceptance-verification (post P3); bullrun story → Done

### Out of scope
- New feature code

### Проверка
```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
