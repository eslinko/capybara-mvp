## Task workspace — `task-scr-capybara-t02-template-cascade-unit-tests`

- Story: [`../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md`](../STORY-SCR-CAPY-ACT-04-catalog-template-seed.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000011-20260928-capy-act-04-template-seed`  
**Skill declared:** javascript-pro  
**Decision Ref:** AC cascade resolve · backlog ACT-04  
**Scaffolded:** 2026-09-28T14:23:51Z  
**Closed:** 2026-09-28T14:27:21Z  
---

## Task: test — template cascade resolve

### Цель
Покрыть seed unit-тестами: loader + `resolveMetricRule` для каждого seeded `templateId` (ожидаемо `source: 'template'` если inline metricRule).

### Факты
1. Cascade: template → subtype → activityType → system ([`resolve.js`](../../../../../../../packages/core/src/family-catalog/resolve.js)).
2. Current test asserts `templates` empty — обновить.

### AC/DoD
- [x] (P0) Assert ≥3 templates loaded with expected ids
- [x] (P0) For each seeded id: `resolveMetricRule` returns non-null rule (prefer source=`template`)
- [x] (P0) Full suite green after change (`npm test`)

### Где менять
- `capybara/tests/unit/family-catalog.test.js`

### Out of scope
- Product action code; docs (t03)

### Проверка
```bash
cd capybara && npx mocha tests/unit/family-catalog.test.js && npm test
```
