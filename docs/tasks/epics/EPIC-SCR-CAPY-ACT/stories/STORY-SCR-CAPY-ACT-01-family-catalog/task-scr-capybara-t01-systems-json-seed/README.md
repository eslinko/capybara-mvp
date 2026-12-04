## Task workspace — `task-scr-capybara-t01-systems-json-seed`

- Story: [`../STORY-SCR-CAPY-ACT-01-family-catalog.md`](../STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Prerequisite: none (first task)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-09-28T13:44:06Z)  
**Wave:** `pkg-000008-20260928-capy-act-01-family-catalog`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope seed/systems/activityTypes/templates; AC systems.json + docs README · [`STORY-SCR-CAPY-ACT-01-family-catalog.md`](../../../../../../backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-01-family-catalog.md) · concept L15/§4  
---

## Task: implement — `systems.json` seed + catalog README

### Цель
Создать `capybara/config/family-catalog/systems.json` с seed `cidead`/`ru`, `activityTypes`, metric/payout rules, пустым/минимальным `templates[]`; опциональный `family-catalog/README.md` со ссылкой на concept.

### Почему это важно
SSOT каталога (concept L15); без файла loader и cascade не на чем работать.

### Факты из кода
1. `capybara/config/` **отсутствует** (verified PLAN_APPLY 2026-09-28T13:37:21Z).
2. Concept path L15: `capybara/config/family-catalog/systems.json` — [`concept-activity-payouts-family-catalog-2026-09-28.md`](../../../../../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md).
3. Draft JSON shape: concept §4 (systems, activityTypes, metricRules, payoutRules, templates).

### Gap / Проблема
Нет каталога на диске; seed systems/types/rules не материализованы.

### AC/DoD
- [x] (P0) `capybara/config/family-catalog/systems.json` существует; seed systems `cidead`, `ru`.
- [x] (P0) `activityTypes`: `control` subtypes `dictant`, `samostoyatelnaya`, `controlnaya`, `entrega`; `exam` без subtype.
- [x] (P0) CIDEAD: metric `score_0_10` (`higher_better`); payout algorithm `score_digit_scale`.
- [x] (P0) RU: payout `custom_only`; metric rules min for `error_count` (`lower_better`) and `percent` (`higher_better`).
- [x] (P0) `templates[]` empty or minimal (ACT-04 fills later).
- [x] (P1) Optional `family-catalog/README.md` one-liner + link to concept.

### Где менять код
- `capybara/config/family-catalog/systems.json` (**создать**)
- `capybara/config/family-catalog/README.md` (опц.)

### Out of scope
- Loader/cascade/algorithm implementation (t02–t04)
- Unit tests (t05); CLI action 4; journal; UI

### Проверка
```bash
test -f capybara/config/family-catalog/systems.json
python3 -c "import json; json.load(open('capybara/config/family-catalog/systems.json'))"
```
