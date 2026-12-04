## Task workspace — `task-scr-capybara-t03-catalog-readme-howto`

- Story: [`../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md`](../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md)
- Prerequisite: t01

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000011-20260928-capy-act-04-template-seed`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ACT-04 docs · concept §8  
**Scaffolded:** 2026-09-28T14:23:51Z  
**Closed:** 2026-09-28T14:27:21Z  
---

## Task: docs — how to extend templates + concept §8 link

### Цель
Документировать пополнение `templates[]` в `family-catalog/README.md`; обновить concept §8 ссылками на seeded ids (`entrega-1.1`, `dictant-ru-1`, `sr-1`).

### AC/DoD
- [x] (P0) README: steps to add a template (id, metadata, optional inline metricRule/payoutRule, cascade note)
- [x] (P0) Concept §8 cross-link / note that ACT-04 seeded these ids (or table updated)
- [x] (P0) No product JS changes

### Где менять
- `capybara/config/family-catalog/README.md`
- `capybara/docs/analysis/concept-activity-payouts-family-catalog-2026-09-28.md` §8

### Out of scope
- Full year inventory; UI

### Проверка
```bash
rg -n 'entrega-1.1|dictant-ru-1|sr-1|templates' capybara/config/family-catalog/README.md capybara/docs/analysis/concept-activity-payouts-family-catalog-2026-09-28.md
```
