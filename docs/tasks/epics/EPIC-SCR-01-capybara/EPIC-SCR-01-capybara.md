# EPIC-SCR-01-capybara — Capybara: семейный $CAPY-эксченж на архитектуре deploy_full

> **source:** `backlog-stories/capybara/EPIC-SCR-CAPYBARA.md`  
> **Профиль:** `capybara` (Vue+Node monolith + CLI) · **Префикс story:** `STORY-SCR-CAPY-*` · **Materialize:** `capybara/docs/tasks/epics/EPIC-SCR-01-capybara/`  
> **Shaping-источник (PA.3):** [`scripts/docs/runtime-infrastructure/`](../../../../scripts/docs/runtime-infrastructure/README.md) (01–08)  
> **Интервью (PA):** 2026-06-30 — решения зафиксированы в каждой story (раздел «Решения интервью»).

## Зачем простыми словами

Capybara — собственный CLI-скрипт в `scripts/`, переиспользующий инфраструктуру `deploy_full` (provider, signer/nonce, contract-loader, retry/rate-limit, Logger), но со **своим** конфигом `scripts/capybara.env` и **своими** действиями. Домен — карманные деньги детей в токене **$CAPY**: родитель (я) выступает обменником «$CAPY → фиат», дети (Tristan, Bastian) — держатели кошельков.

Все действия работают **только** с токеном $CAPY (стандартный ERC20).

## Stories

| # | Story | Тип | Суть |
|---|-------|-----|------|
| 00 | [STORY-SCR-CAPY-00 — инфра: router, capybara.env, $CAPY-loader](stories/STORY-SCR-CAPY-00-infra-router-env-token/STORY-SCR-CAPY-00-infra-router-env-token.md) | infra | Общий фундамент: `capybara.env` loader, provider из env, ERC20-обёртка над $CAPY, реестр кошельков (Tristan/Bastian/parent), `CapybaraRouter` + dispatch `CAPYBARA_ACTION` |
| 01 | [STORY-SCR-CAPY-01 — sweep баланса ребёнка → родителю](stories/STORY-SCR-CAPY-01-sweep-balance-to-parent/STORY-SCR-CAPY-01-sweep-balance-to-parent.md) | action 1 | Перевести $CAPY с кошелька ребёнка родителю (сумма или полный баланс), залогировать сколько было |
| 03 | [STORY-SCR-CAPY-03 — mock / dry-run режим (`CAPY_MODE`)](stories/STORY-SCR-CAPY-03-mock-dry-run-mode/STORY-SCR-CAPY-03-mock-dry-run-mode.md) | infra (cross-cutting) | Предохранитель: `CAPY_MODE=mock` (default) гоняет всю логику без отправки $CAPY; `gfl_reality` — боевой |
| 02 | [STORY-SCR-CAPY-02 — дневные выплаты: расчёт, сверка, TTY-подтверждение, parent→child transfer](stories/STORY-SCR-CAPY-02-daily-payments-reconcile/STORY-SCR-CAPY-02-daily-payments-reconcile.md) | action 2 | Reconcile-aware долг за период, разбивка RU+emoji, TTY «да/нет», один transfer parent→child, NDJSON per-wallet |
| 04 | [STORY-SCR-CAPY-04 — журнал выплат + Polygonscan indexer reconcile](stories/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md) | action 2 (enhancement) | Polygonscan indexer для `actual_by_day`, богатый NDJSON-журнал, mock/бой раздельно, block-scan fallback |
| 05 | [STORY-SCR-CAPY-05 — action 3: charge child→pool + split `all` + unified journal](stories/STORY-SCR-CAPY-05-charge-child-to-pool-with-split/STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md) | action 3 | Списание с ребёнка в пул; split `all`; единый типизированный журнал; ретрофит sweep |

## Порядок реализации

1. **CAPY-00** (infra) — фундамент, от него зависят оба действия.
2. **CAPY-01** (action 1) — простое write-действие (один transfer), на нём обкатывается ERC20-обёртка.
3. **CAPY-02** (action 2) — reconcile + confirmed payment (TTY), использует event-queries, parent key и per-wallet NDJSON.
4. **CAPY-04** (action 2 enhancement) — после CAPY-02/03: indexer + журнал-отчёт (зависит от reconcileEngine, NDJSON, CAPY_MODE).
5. **CAPY-05** (action 3) — после CAPY-04: charge-to-pool + unified typed journal + sweep retrofit.

## Epic Goal (верификация эпика)

- [ ] `scripts/capybara.js` (или эквивалент) запускается через `CAPYBARA_ACTION=<n>` и роутит в action-классы по образцу [`deploy_full.js` DeployRouter](../../../../../deploy_full.js#L70).
- [ ] Конфиг читается из `scripts/capybara.env` (отдельный SSOT, не `scripts/.env`).
- [ ] $CAPY-операции (balanceOf / transfer / Transfer-события) работают через переиспользуемую ERC20-обёртку.
- [ ] Action 1 и Action 2 проходят свои Acceptance Criteria и покрыты offline-тестами (mock provider/token).

## Вне scope эпика

- Любые действия с токенами кроме $CAPY.
- Деплой самого $CAPY (токен уже существует, адрес даётся в `capybara.env`).
- Фиат-сторона обмена (банк/перевод денег) — вне блокчейна, не автоматизируется здесь.
- Web/UI — только CLI.

## Парадигма-якорь

Архитектура — [runtime-infrastructure 01–05](../../../runtime-infrastructure/README.md): router + DI ([01](../../../runtime-infrastructure/01-architecture-overview.md)), provider/signer/nonce ([02](../../../runtime-infrastructure/02-web3-connection.md)), contract-loader ([03](../../../runtime-infrastructure/03-contract-management.md)), retry/rate-limit ([04](../../../runtime-infrastructure/04-resilience-rate-limiting.md)), config/env/log ([05](../../../runtime-infrastructure/05-config-env-logging.md)).
