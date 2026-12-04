# EPIC-SCR-CAPY-ADV — Activity payout advance (Capybara CLI)

> **Профиль:** advance · **Префикс story:** `STORY-SCR-CAPY-ADV-01..06`  
> **Parent REQ:** [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md)  
> **Architecture:** [`../../architecture/02-activity-payout-advance/00-overview.md`](../../architecture/02-activity-payout-advance/00-overview.md)  
> **Interview (tech-arch):** [`../../analysis/zeya888.target-tech-arch-interview-02-activity-payout-advance-2026-11-10.md`](../../analysis/zeya888.target-tech-arch-interview-02-activity-payout-advance-2026-11-10.md)  
> **Related:** REQ-01 / [`../capybara-debt/`](../capybara-debt/) (паттерны; журналы не смешивать)

## Зачем

Аванс CAPY ребёнку до финальной валидации активности (CIDEAD и т.п.): отдельный журнал обязательств, issue pool→child, clawback settle child→pool (или forgive без transfer), опциональный hook action 4 с `ADVANCE_ID` и preflight — без UI/cron/новых контрактов (REQ §9 OOS).

## Архитектурный контракт (locked tech-arch)

- Twin Debt: отдельный Advance NDJSON под `logs/capybara/advance/…`  
- Одно `CAPYBARA_ACTION` (кандидат **7**) + env sub-op  
- Limits: отдельный file SSOT + optional env; fail-closed  
- Clawback: `CapyToken` — **не** полный action 3; не писать payment `charge`  
- Action 4 + `ADVANCE_ID`: preflight `balance_now + payout ≥ remainder` + одно combined preview  
- Read status: JSON stdout + human stderr  
- Ownership: limits example в Git; working limits + journals local; packaging N/A  

## Stories

| # | Story | Depends |
|---|-------|---------|
| 01 | [ADV-01 — journal + projection](STORY-SCR-CAPY-ADV-01-journal-and-projection.md) | — |
| 02 | [ADV-02 — limits config](STORY-SCR-CAPY-ADV-02-limits-config.md) | ADV-01 |
| 03 | [ADV-03 — CLI issue/forgive/status](STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md) | ADV-01, ADV-02 |
| 04 | [ADV-04 — settle-helper manual](STORY-SCR-CAPY-ADV-04-settle-helper-manual.md) | ADV-01, ADV-03 |
| 05 | [ADV-05 — action 4 hook](STORY-SCR-CAPY-ADV-05-action4-advance-hook.md) | ADV-04 |
| 06 | [ADV-06 — tests + manual](STORY-SCR-CAPY-ADV-06-tests-and-manual.md) | ADV-01…05 |

## Epic Goal

- [ ] Durable Advance journal + remainder projection  
- [ ] Limits fail-closed + override  
- [ ] CLI action 7 + issue/forgive/summary/show  
- [ ] Settle-helper + manual settle + intent  
- [ ] Action 4 ADVANCE_ID preflight + combined preview  
- [ ] Tests + USER-MANUAL / docs  

## Порядок

01 → 02 → 03 → 04 → 05 → 06.

## Explicit Not

NEW ADMIN/UI · auto-average scoring · partial/mass settle · merge with Debt journal · activate pkg without operator ask.
