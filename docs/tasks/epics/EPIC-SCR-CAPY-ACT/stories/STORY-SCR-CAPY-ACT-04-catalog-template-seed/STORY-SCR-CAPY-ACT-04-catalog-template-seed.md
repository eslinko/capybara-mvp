# STORY-SCR-CAPY-ACT-04 — Catalog template seed (family inventory)

## Meta
- **Key:** `STORY-SCR-CAPY-ACT-04-catalog-template-seed`
- **Epic:** `EPIC-SCR-CAPY-ACT`
- **Status:** 🟢 Done (P3 2026-09-28T14:27:21Z)
- **Depends:** ACT-01
- **Concept:** [concept-activity-payouts-family-catalog-2026-09-28.md](../../../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md) §8
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-04-catalog-template-seed.md`
- **decision_ref:**
  - `capybara/docs/tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-04-catalog-template-seed.md`
  - `capybara/docs/analysis/concept-activity-payouts-family-catalog-2026-09-28.md` §8
  - `capybara/docs/tasks/epics/EPIC-SCR-CAPY-ACT/EPIC-SCR-CAPY-ACT.md`
- **Package:** `pkg-000011-20260928-capy-act-04-template-seed`
- **APPLY notes:** CIDEAD level provisional=`1`; dictant templateId=`dictant-ru-1` (was TBD)

## Зачем простыми словами
Наполнить каталог реальными (или ближайшими) шаблонами контрольных семьи — CIDEAD entrega, диктанты, самостоятельные — чтобы в вызовах action 4 ссылаться на стабильные `templateId`, а не на ad-hoc строки.

## Scope
- Добавить записи в `templates[]` `systems.json`.
- Минимум:
  1. CIDEAD · Matemáticas · T1 · control/`entrega` · `entrega-1.1` (level=`1` provisional)
  2. RU · русский · control/`dictant` · `dictant-ru-1` · metric `error_count`
  3. RU · алгебра · grade-8 · control/`samostoyatelnaya` · `sr-1` · metric `percent`
- Документировать в `family-catalog/README.md` + concept §8 cross-link.
- Не менять behavior actions 0–3.

## Acceptance Criteria
- [x] ≥3 template entries on disk with stable ids
- [x] Each template resolves metric rule via cascade (unit or loader check)
- [x] INDEX/concept cross-link updated if paths change
- [x] No code change to actions 0–3 behavior

## Вне scope
- Полный перечень всех контрольных года
- UI picker дерева
- `system=family` hobbies

## Точки в коде / docs
- `capybara/config/family-catalog/systems.json` (templates)
- `capybara/config/family-catalog/README.md`
- concept §8 inventory
- `capybara/tests/unit/family-catalog.test.js`

## Task queue (pkg-000011)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-seed-templates-systems-json](task-scr-capybara-t01-seed-templates-systems-json/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-template-cascade-unit-tests](task-scr-capybara-t02-template-cascade-unit-tests/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-catalog-readme-howto](task-scr-capybara-t03-catalog-readme-howto/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-story-acceptance-verification](task-scr-capybara-t04-story-acceptance-verification/README.md) | ✅ Done |

## Validation Gate
- [x] Loader loads seeded templates without error
- [x] `cd capybara && npm test` if tests touch catalog
**Validated:** PASS 2026-09-28T14:27:21Z · 147 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ACT-04-catalog-template-seed.md](story-acceptance-gate-STORY-SCR-CAPY-ACT-04-catalog-template-seed.md)
