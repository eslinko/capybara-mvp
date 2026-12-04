# EPIC-SCR-CAPY-ACT — Activity validation + Payouts (education metrics)

> **Профиль:** act · **Префикс story:** `STORY-SCR-CAPY-ACT-01..04`  
> **CLI:** `CAPYBARA_ACTION=4` (Payouts) — появляется в ACT-03  
> **Concept SSOT:** [concept-activity-payouts-family-catalog-2026-09-28.md](../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Phase E

## Зачем

Зачёт учебной активности (контрольные, самостоятельные, диктанты, CIDEAD entrega, экзамены): **валидированные метрики** в журнал + **опциональная** выплата $CAPY ребёнку. Не путать с CAPY-10 (`pay_entrega` без метрик в EPIC-SCR-CAPY-CORE).

## Архитектурный контракт

```
capybara/config/family-catalog/systems.json
        │
        ▼
CapybaraActionsManager action 4
  ├── resolve metric/payout rules (cascade)
  ├── validate activity → staging activity_validated
  ├── optional transfer parent→child (auto|custom amount)
  └── commit journal: activity_validated + optional payout (submission_id)
       rollback staging if transfer fails
```

## Stories

| # | Story | Depends |
|---|-------|---------|
| 01 | [ACT-01 — family catalog systems.json](STORY-SCR-CAPY-ACT-01-family-catalog.md) | — |
| 02 | [ACT-02 — journal activity_validated + payout](STORY-SCR-CAPY-ACT-02-journal-activity-events.md) | ACT-01 |
| 03 | [ACT-03 — CAPYBARA_ACTION=4 CLI](STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md) | ACT-01, ACT-02 |
| 04 | [ACT-04 — catalog template seed](STORY-SCR-CAPY-ACT-04-catalog-template-seed.md) | ACT-01 |

## Epic Goal

- [ ] Каталог на диске загружается; cascade metric/payout rules покрыты unit-тестами
- [ ] Журнал пишет `activity_validated` (± `payout`) с `submission_id`; rollback при fail transfer
- [ ] `CAPYBARA_ACTION=4` работает в mock; CIDEAD auto amount; RU custom; score 0 → без payout
- [ ] USER-MANUAL § action 4; actions 0–3 без регрессии
- [ ] CAPY-10 не используется как реализация action 4

## Порядок

ACT-01 → ACT-02 → ACT-03; ACT-04 параллельно или после минимального seed в ACT-01.

## Зависит от

EPIC-SCR-CAPYBARA (CLI 0–3 Done), MIG complete (код в `capybara/packages/core`).

## Вне scope эпика

`system=family` (хобби), Supabase, UI ребёнка, агрегаты профиля, ProductActionRouter CAPY-07…11.
