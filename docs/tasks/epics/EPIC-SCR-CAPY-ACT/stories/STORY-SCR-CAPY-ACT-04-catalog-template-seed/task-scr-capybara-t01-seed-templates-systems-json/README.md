## Task workspace — `task-scr-capybara-t01-seed-templates-systems-json`

- Story: [`../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md`](../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md)
- Prerequisite: ACT-01 Done (`templates: []` today)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000011-20260928-capy-act-04-template-seed`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ACT-04 · concept §8  
**Scaffolded:** 2026-09-28T14:23:51Z  
**Closed:** 2026-09-28T14:27:21Z  
---

## Task: data — seed ≥3 templates in systems.json

### Цель
Добавить в `templates[]` три стабильных записи с metadata + inline `metricRule` (где нужно для cascade source=`template`).

### Seed (APPLY provisional)

| id | system | level | period | subject | type/subtype | metricRule |
|----|--------|-------|--------|---------|--------------|------------|
| `entrega-1.1` | cidead | `1` | T1 | matematicas | control/entrega | score_0_10 (or inherit; prefer inline for template source) |
| `dictant-ru-1` | ru | — | — | russkiy | control/dictant | error_count |
| `sr-1` | ru | grade-8 | — | algebra | control/samostoyatelnaya | percent |

### AC/DoD
- [x] (P0) `templates.length >= 3` with ids above
- [x] (P0) Each entry has stable `id`; metadata fields for operator inventory
- [x] (P0) Loader (`loadFamilyCatalog`) still succeeds
- [x] (P0) No changes to actions 0–3 code

### Где менять
- `capybara/config/family-catalog/systems.json`

### Out of scope
- Unit tests (t02); README howto (t03)

### Проверка
```bash
node -e "const {loadFamilyCatalog}=require('./packages/core/src/family-catalog'); console.log(loadFamilyCatalog().templates.map(t=>t.id))"
```
