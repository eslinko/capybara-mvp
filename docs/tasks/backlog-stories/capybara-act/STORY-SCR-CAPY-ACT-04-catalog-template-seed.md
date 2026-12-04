# STORY-SCR-CAPY-ACT-04 — Catalog template seed (family inventory)

## Meta
- **Key:** `STORY-SCR-CAPY-ACT-04-catalog-template-seed`
- **Epic:** `EPIC-SCR-CAPY-ACT`
- **Status:** 🟢 Done (P3 2026-09-28T14:27:21Z) → [pipeline](../../epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-04-catalog-template-seed/) · pkg-000011 · gate PASS · **147** tests
- **Depends:** ACT-01
- **Concept:** [concept-activity-payouts-family-catalog-2026-09-28.md](../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md) §8
- **Execution skill:** `javascript-pro`
- **Package:** `pkg-000011-20260928-capy-act-04-template-seed`
- **APPLY notes:** CIDEAD level provisional=`1`; dictant templateId=`dictant-ru-1`

## Зачем простыми словами
Наполнить каталог реальными (или ближайшими) шаблонами контрольных семьи — CIDEAD entrega, диктанты, самостоятельные — чтобы в вызовах action 4 ссылаться на стабильные `templateId`, а не на ad-hoc строки.

## Scope
- Добавить записи в `templates[]` (или согласованный раздел) `systems.json` / соседние JSON при необходимости.
- Минимум из интервью:
  1. CIDEAD · Matemáticas · T1 · control/`entrega` · `entrega-1.1` (level/curso уточнить у оператора при apply)
  2. RU · русский · control/`dictant` · metric `error_count`
  3. RU · алгебра · grade-8 · control/`samostoyatelnaya` · `sr-1` · metric `percent`
- Документировать в concept или `family-catalog/README.md` как пополнять каталог.
- Не блокирует минимальный ACT-03 (можно вызывать с ad-hoc templateId до seed).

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
- concept §8 inventory

## Validation Gate
- [x] Loader loads seeded templates without error
- [x] `cd capybara && npm test` if tests touch catalog
**Validated:** PASS 2026-09-28T14:27:21Z · 147 passing
