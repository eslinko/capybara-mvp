# EPIC-SCR-CAPYBARA — Capybara CLI: семейный $CAPY-эксченж

> **Статус:** 🟢 **Closed (CLI complete)** — 2026-07-07  
> **Следующий этап:** [EPIC-SCR-CAPY-MIG](../capybara-mig/EPIC-SCR-CAPY-MIG.md) → [EPIC-SCR-CAPY-CORE](../capybara-core/EPIC-SCR-CAPY-CORE.md) + [EPIC-SCR-CAPYUI](../capybara-ui/EPIC-SCR-CAPYUI.md)  
> **Progress:** [ROADMAP.md](../ROADMAP.md)

> **Профиль:** `capybara` (CLI) · **Префикс story:** `STORY-SCR-CAPY-*` · **Materialize:** `capybara/docs/tasks/epics/EPIC-SCR-01-capybara/`
> **Shaping-источник (PA.3):** [`docs/runtime-infrastructure/`](../../../runtime-infrastructure/README.md) (01–08)

## Зачем простыми словами

Capybara CLI — скрипт для семейного $CAPY-банка: sweep, daily payments, charge to pool. Код в `scripts/lib/capybara/` (до MIG — перенос в `capybara/packages/core`).

## Stories (all Done)

| # | Story | Статус |
|---|-------|--------|
| 00 | [CAPY-00 — infra](STORY-SCR-CAPY-00-infra-router-env-token.md) | 🟢 Done |
| 01 | [CAPY-01 — sweep](STORY-SCR-CAPY-01-sweep-balance-to-parent.md) | 🟢 Done |
| 02 | [CAPY-02 — daily payments](STORY-SCR-CAPY-02-daily-payments-reconcile.md) | 🟢 Done |
| 03 | [CAPY-03 — mock mode](STORY-SCR-CAPY-03-mock-dry-run-mode.md) | 🟢 Done |
| 04 | [CAPY-04 — journal + indexer](STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md) | 🟢 Done |
| 05 | [CAPY-05 — charge to pool](STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md) | 🟢 Done |

## Epic Goal (verified)

- [x] `scripts/capybara.js` routes via `CAPYBARA_ACTION`
- [x] Config from `scripts/capybara.env`
- [x] Actions 0–3 + 113 unit tests passing
- [x] NDJSON journal + Polygonscan indexer

## Superseded scope

Web/UI — см. [EPIC-SCR-CAPYUI](../capybara-ui/EPIC-SCR-CAPYUI.md) (Family Wallet, mockup SSOT).

## Парадигма-якорь

[runtime-infrastructure 01–05](../../../runtime-infrastructure/README.md)
