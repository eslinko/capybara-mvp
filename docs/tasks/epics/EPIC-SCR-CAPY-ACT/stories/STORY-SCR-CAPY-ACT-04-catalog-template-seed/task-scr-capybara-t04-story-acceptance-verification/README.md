## Task workspace — `task-scr-capybara-t04-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md`](../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md)
- Prerequisite: t01–t03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000011-20260928-capy-act-04-template-seed`  
**Skill declared:** javascript-pro  
**Decision Ref:** story Validation Gate · backlog ACT-04  
**Scaffolded:** 2026-09-28T14:23:51Z  
**Closed:** 2026-09-28T14:27:21Z  
---

## Task: gate — story acceptance verification

### Цель
Закрыть story gate: AC checklist + live `npm test` + `--verify --check-dates`; sync bullrun/INDEX/backlog Status → Done.

### AC/DoD
- [x] (P0) Gate file Result=PASS with evidence rows
- [x] (P0) All story AC checked
- [x] (P0) Bullrun + backlog INDEX updated in same iteration

### Где менять
- `story-acceptance-gate-STORY-SCR-CAPY-ACT-04-catalog-template-seed.md`
- pipeline story Validated + Status
- bullrun / INDEX / backlog story Meta Status

### Проверка
```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
