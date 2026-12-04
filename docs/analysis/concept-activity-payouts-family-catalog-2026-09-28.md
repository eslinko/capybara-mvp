# Concept: Activity validation + Payouts (family catalog)

- **Тип:** product/architecture concept · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата:** 2026-09-28
- **Источник:** интервью оператора (продукт + CTO) в чате VAL/PA 2026-09-27…28
- **Пакет backlog:** [EPIC-SCR-CAPY-ACT](../tasks/backlog-stories/capybara-act/EPIC-SCR-CAPY-ACT.md)
- **Режим:** концепт + locked decisions. Не execute кода в этом файле.

---

## 1. Зачем

Оплата контрольных/экзаменов — не «просто токены», а **зачёт учебной активности**: валидированные метрики в журнал (позже — профиль ребёнка) + опциональная выплата $CAPY.

Сейчас родитель делает всё в CLI одним действием. В модели сразу закладываем шаги submission → validation → optional payout (для будущего приложения ребёнка).

---

## 2. Locked decisions (SSOT интервью)

| ID | Решение |
|----|---------|
| L1 | `CAPYBARA_ACTION=4` — **Payouts / Выплаты** |
| L2 | Модель: submission → validation → optional payout; CLI v1 инкапсулирует шаги в одном вызове |
| L3 | Метрики и payout **развязаны** (можно зачесть с amount=0 / без payout) |
| L4 | Всегда **per child** (`tristan` \| `bastian`) |
| L5 | Amount: **auto** из payout-правила каталога **или** **custom** (RU пока только custom) |
| L6 | `systems[]` расширяемый: сейчас `cidead`, `ru`; позже `family` (хобби) — **out of scope** ACT |
| L7 | Дерево: `system → level → subject → activityType → templateId` + опц. `period` (триместр) |
| L8 | Сдача = запись(и) журнала; каталог = семейные настройки JSON |
| L9 | CIDEAD: `Primaria\|Secundaria` × 1–6; 3 триместра; контрольные в триместре; экзамены по итогам |
| L10 | `activityType`: `control` \| `exam`; у `control` subtypes (транслит): `dictant`, `samostoyatelnaya`, `controlnaya`, `entrega` |
| L11 | Метрики: cascade + override на любом уровне (system / type / subtype / template); направление `higher_better` \| `lower_better` |
| L12 | Журнал: два события — `activity_validated` + опц. `payout`, связь `submission_id` |
| L13 | Transfer fail → **rollback** (staging → commit после успеха) |
| L14 | CLI v1: локальный NDJSON; Supabase — отдельная волна |
| L15 | Каталог path: `capybara/config/family-catalog/systems.json` |
| L16 | Подробный снимок метрик в событии; агрегаты профиля — позже |
| L17 | CIDEAD payout: см. §5 (digit-strip / scale от оценки); score `0` → без payout, validation пишется |
| L18 | CAPY-06…13 / CAPY-10 Pay Entrega (core UI track) **не** SSOT для action 4 — см. §8 |

---

## 3. Дерево каталога

```
system          e.g. cidead | ru | (later family)
  └─ level      e.g. primaria-3 | secundaria-1 | grade-8
       └─ period?   e.g. T1 | T2 | T3  (optional; CIDEAD trimestre)
            └─ subject
                 └─ activityType   control | exam
                      └─ subtype?  (control only) dictant|samostoyatelnaya|controlnaya|entrega
                           └─ templateId   e.g. entrega-1.1 | sr-1 | dictant-ru-1
```

Будущий UX ребёнка: выбирает узлы дерева → указывает «сделано» + metric value → parent validates.  
CLI v1: parent сразу validation (+ payout), без отдельного submission UI.

---

## 4. Каталог JSON (`systems.json`)

Назначение: shared across calls — типы, subtypes, metric rules, payout rules, seed systems.

Черновая структура (уточняется в ACT-01):

```json
{
  "version": 1,
  "systems": [
    {
      "id": "cidead",
      "levels": { "tracks": ["primaria", "secundaria"], "range": [1, 6] },
      "periods": ["T1", "T2", "T3"],
      "metricRule": {
        "id": "score_0_10",
        "kind": "number",
        "min": 0,
        "max": 10,
        "direction": "higher_better"
      },
      "payoutRule": {
        "id": "cidead_score_to_capy",
        "mode": "auto",
        "algorithm": "score_digit_scale"
      }
    },
    {
      "id": "ru",
      "payoutRule": { "mode": "custom_only" }
    }
  ],
  "activityTypes": [
    { "id": "control", "subtypes": ["dictant", "samostoyatelnaya", "controlnaya", "entrega"] },
    { "id": "exam", "subtypes": [] }
  ],
  "metricRules": [],
  "payoutRules": [],
  "templates": []
}
```

**Cascade:** template → subtype → activityType → system (первый найденный выигрывает / override вниз по дереву — зафиксировать в ACT-01 тестами).

---

## 5. CIDEAD payout algorithm (`score_digit_scale`)

Интервью: 10 баллов → 1000 CAPY; 7.22 → 722; 7.2226 → 72226; **без** «красивого» округления.

Рабочее правило для ACT-01/ACT-03:

1. Взять **каноническую десятичную строку** оценки, как ввёл оператор (сохранить все дробные цифры).
2. Если дробной части нет — дополнить ровно **двумя** нулями после точки (`10` → `10.00`, `7` → `7.00`).
3. Убрать точку: `10.00` → `1000`, `7.22` → `722`, `7.2226` → `72226`.
4. Если числовое значение score == `0` → **не** создавать `payout` (только `activity_validated`).

Эквивалент для ≤2 знаков: `amount ≈ score × 100`. Доп. знаки увеличивают масштаб (ещё ×10 на каждый знак).

---

## 6. Журнал (локальный NDJSON)

Два `type` (имена полей — ACT-02):

| type | Когда | Состав (минимум) |
|------|-------|------------------|
| `activity_validated` | всегда при успешной валидации | `submission_id`, child, дерево (system/level/period/subject/type/subtype/templateId), metricDef snapshot, value, validatedBy=`parent`, ts, mode |
| `payout` | если amount > 0 и transfer ok | тот же `submission_id`, amount, from/to, txHash?, mode |

**Staging/commit (L13):** пока transfer не успешен (или не нужен), финальные строки журнала не commit. При fail — rollback staging.

Профиль ребёнка позже = view/агрегаты поверх `activity_validated` (не в ACT).

---

## 7. CLI v1 (смысл контракта)

`CAPYBARA_ACTION=4` + `CAPYBARA_WALLET=tristan|bastian` + ссылки на коды каталога + metric value + work/template id + либо custom amount, либо auto.

Точный набор env-имён — ACT-03. Шаги внутри: resolve rules → compute amount → (если amount>0) transfer parent→child → commit journal pair.

Mock (`CAPY_MODE=mock`): те же journal semantics, без реальной цепи.

---

## 8. Примеры семьи (инвентарь-якоря)

| # | system | level | period | subject | type | subtype | templateId | metric | value | payout |
|---|--------|-------|--------|---------|------|---------|------------|--------|-------|--------|
| 1 | cidead | `1` (provisional) | T1 | matematicas | control | entrega | `entrega-1.1` | score_0_10 | (e.g. 8.5) | auto digit-scale |
| 2 | ru | — | — | russkiy | control | dictant | `dictant-ru-1` | error_count ↓ | 5 | custom / 0 |
| 3 | ru | grade-8 | — | algebra | control | samostoyatelnaya | `sr-1` | percent 0–100 | 55 | custom |

**Seeded ACT-04** (`2026-09-28`): entries live in [`capybara/config/family-catalog/systems.json`](../../config/family-catalog/systems.json) `templates[]`. How to extend: [`family-catalog/README.md`](../../config/family-catalog/README.md).

---

## 9. Расхождение с CAPY-10 / core package

| | CAPY-10 (EPIC-SCR-CAPY-CORE) | ACT (этот концепт) |
|--|------------------------------|---------------------|
| Цель | UX product op `pay_entrega` + comment | Образовательный зачёт + метрики + опц. payout |
| Метрики | нет | да, каталог + snapshot |
| Action | ProductActionRouter (после CAPY-12) | `CAPYBARA_ACTION=4` legacy CLI path |
| Entrega | param `entregaId` | subtype `entrega` + `templateId` |

**Правило:** не реализовывать ACT через CAPY-10 as-is. При P1.3 ACT — в epic note: CAPY-10 либо later rewrite, либо deprecate относительно action 4.

Ключи `CAPY-06…13` заняты core — пакет ACT использует префикс `STORY-SCR-CAPY-ACT-*`.

---

## 10. Out of scope (сейчас)

- `system=family` (театр, лепка, спорт…)
- Supabase / Mongo dual-write профилей
- UI ребёнка / parent validation queue в приложении
- Агрегаты профиля (средние, стрики)
- Изменение actions 0–3

---

## 11. Пакет stories

| Key | Фокус |
|-----|--------|
| ACT-01 | `systems.json` + cascade rules + seed |
| ACT-02 | journal types + staging/commit |
| ACT-03 | Action 4 CLI + tests + USER-MANUAL |
| ACT-04 | seed templates семьи |

Порядок: 01 → 02 → 03; 04 параллельно/после.
