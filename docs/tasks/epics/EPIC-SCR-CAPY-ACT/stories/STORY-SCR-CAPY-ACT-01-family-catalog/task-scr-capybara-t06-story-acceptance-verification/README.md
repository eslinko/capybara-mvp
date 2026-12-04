## Task workspace — `task-scr-capybara-t06-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-ACT-01-family-catalog.md`](../STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Prerequisite: t01–t05 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-09-28T13:44:06Z)  
**Wave:** `pkg-000008-20260928-capy-act-01-family-catalog`  
**Skill declared:** javascript-pro  
**Decision Ref:** All Story AC · [`story-acceptance-gate-STORY-SCR-CAPY-ACT-01-family-catalog.md`](../story-acceptance-gate-STORY-SCR-CAPY-ACT-01-family-catalog.md) · template [`story-acceptance-gate-template.md`](../../../../../../../../docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md)  
---

## Task: verify — story acceptance gate STORY-SCR-CAPY-ACT-01

### Цель
Закрыть story gate: все backlog AC → PASS с evidence paths; acceptance-verification; `--verify --check-dates`; `cd capybara && npm test`.

### Почему это важно
Финальный task пакета; без gate story не считается Done.

### Факты из кода
- Gate scaffold PENDING: [`story-acceptance-gate-STORY-SCR-CAPY-ACT-01-family-catalog.md`](../story-acceptance-gate-STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Package: `pkg-000008-20260928-capy-act-01-family-catalog.yaml`

### Gap / Проблема
Story not verified; gate all PENDING until P3.

### AC/DoD
- [x] (P0) All 5 backlog AC marked PASS in story gate with file evidence.
- [x] (P0) `acceptance-verification-task-scr-capybara-t06-story-acceptance-verification.md` with live `--print-utc-now` stamp.
- [x] (P0) `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify` → ok.
- [x] (P0) `--verify --check-dates` → ok.
- [x] (P0) `cd capybara && npm test` PASS.

### Где менять код
- `story-acceptance-gate-STORY-SCR-CAPY-ACT-01-family-catalog.md`
- `acceptance-verification-task-scr-capybara-t06-story-acceptance-verification.md` (post P3)
- `capybara/docs/tasks/bullrun-launch-index.md` (story → Done)

### Out of scope
- New feature code (verification only)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
