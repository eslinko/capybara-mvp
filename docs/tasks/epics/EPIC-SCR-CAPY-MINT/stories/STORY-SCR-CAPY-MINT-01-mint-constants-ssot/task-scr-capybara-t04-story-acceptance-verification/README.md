## Task workspace — `task-scr-capybara-t04-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`](../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md)
- Prerequisite: t01–t03 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000012-20261012-capy-mint-01-constants`  
**Skill declared:** javascript-pro  
**Decision Ref:** story Validation Gate · backlog MINT-01  
**Scaffolded:** 2026-10-12T10:07:25Z  
**Closed:** 2026-10-12T10:10:31Z  
---

## Task: gate — story acceptance verification

### Цель
Зафиксировать готовность config к MINT-02: checklist story AC + sync bullrun/INDEX.

### AC/DoD
- [x] (P0) Gate file Result=PASS with evidence rows
- [x] (P0) Checklist story AC отмечен после review
- [x] (P0) Story Status → Done только после t01–t03
- [x] (P0) Bullrun + backlog INDEX updated in same iteration

### Где менять
- `story-acceptance-gate-STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`
- pipeline story Validated + Status
- bullrun / INDEX / backlog story Meta Status

### Out of scope
- HTML / mint.js

### Проверка
```bash
test -f capybara/scripts/capybara-mint-config.js
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```
