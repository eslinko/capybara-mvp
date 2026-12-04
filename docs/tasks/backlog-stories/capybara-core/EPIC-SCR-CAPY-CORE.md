# EPIC-SCR-CAPY-CORE — Product backend (5 UX operations + journal v2)

> **Профиль:** core · **Префикс story:** `STORY-SCR-CAPY-06..13`  
> **Package:** `capybara/packages/core`  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · stories #12–19

## Зачем

Надстроить слой **ProductAction** поверх legacy CLI actions 1–3; расширить журнал полями `operation`, `comment`, `group_id`; реализовать Pay Entrega и Abstract Payment для соответствия mockups.

## Архитектурный контракт

```
ProductActionRouter (@capybara/core)
  ├── exchange_to_fiat  → SweepToParentAction + comment
  ├── payment           → ChargeToPoolAction (all+split) + comment + group_id
  ├── daily_payment     → DailyPaymentsAction + skippedDays
  ├── pay_entrega       → parent→child transfer + entregaId
  └── abstract_payment  → reward (+) / charge (-) + required comment
```

Journal v2 tx-row: `operation`, `comment`, `group_id`, `entrega_id`; legacy `type` сохраняется. `type:day` не отдаётся в UI API (G1).

## Stories

| # | Story | Mockup |
|---|-------|--------|
| 06 | [CAPY-06 — journal v2 schema](STORY-SCR-CAPY-06-journal-v2-schema.md) | mockup-03 |
| 12 | [CAPY-12 — ActionContext refactor](STORY-SCR-CAPY-12-action-context-refactor.md) | mockup-05 |
| 07 | [CAPY-07 — Exchange to Fiat](STORY-SCR-CAPY-07-exchange-to-fiat.md) | mockup-04 §8 |
| 08 | [CAPY-08 — Payment split](STORY-SCR-CAPY-08-payment-split.md) | mockup-04 §9 |
| 09 | [CAPY-09 — Daily Payment + preview](STORY-SCR-CAPY-09-daily-payment-preview.md) | mockup-04 §10 |
| 10 | [CAPY-10 — Pay Entrega](STORY-SCR-CAPY-10-pay-entrega.md) | mockup-04 §11 |
| 11 | [CAPY-11 — Abstract Payment](STORY-SCR-CAPY-11-abstract-payment.md) | mockup-04 §12 |
| 13 | [CAPY-13 — Dashboard read service](STORY-SCR-CAPY-13-dashboard-read-service.md) | mockup-02 |

## Epic Goal

- [ ] 5 product operations work in `CAPY_MODE=mock` via ProductActionRouter
- [ ] Journal rows include `operation` + `comment` where mockup requires
- [ ] CLI actions 0–3 unchanged behavior via env fallback
- [ ] Unit tests green; no regression on 113 baseline

## Порядок

06 → 12 → (07, 08, 09 параллельно) → (10, 11) → 13

## Зависит от

EPIC-SCR-CAPY-MIG (MIG-04 gate).
