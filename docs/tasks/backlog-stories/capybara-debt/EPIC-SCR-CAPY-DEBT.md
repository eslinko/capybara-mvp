# EPIC-SCR-CAPY-DEBT — Child debt accounting (Capybara CLI)

> **Профиль:** debt · **Префикс story:** `STORY-SCR-CAPY-DEBT-01..09`  
> **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md)  
> **Architecture:** [`../../architecture/01-child-debt-accounting/00-overview.md`](../../architecture/01-child-debt-accounting/00-overview.md)  
> **Interview (tech-arch):** [`../../analysis/zeya888.target-tech-arch-interview-01-child-debt-accounting-2026-10-26.md`](../../analysis/zeya888.target-tech-arch-interview-01-child-debt-accounting-2026-10-26.md)  
> **Method (remainder check):** [`../../analysis/analysis-tristan-debt-remainder-method-2026-11-09.md`](../../analysis/analysis-tristan-debt-remainder-method-2026-11-09.md)  
> **UX (summary table):** [`../../analysis/analysis-tristan-debt-summary-cli-2026-11-09.md`](../../analysis/analysis-tristan-debt-summary-cli-2026-11-09.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Phase J

## Зачем

Учёт долгов ребёнка перед семейным пулом в существующем CLI: журнал обязательств отдельно от payment NDJSON, лимиты, погашение в тот же пул, санкции и сверка pending-переводов — без новых сервисов/БД/контрактов (REQ §12 OOS).

## Архитектурный контракт (locked tech-arch)

- Отдельный Debt NDJSON, per-child под accounting scope  
- Одно `CAPYBARA_ACTION` (**6**) + env sub-op  
- Limits: file SSOT + optional env overrides; fail-closed  
- Repay: reuse `CapyToken` / confirm / mock — **не** action 3; intent в Debt journal  
- Ownership: limits example в Git; working limits + journals local  
- Read status (`summary`/`show`): тот же `projectDebtRemainder`; CLI отдаёт machine-readable JSON на stdout (DEBT-08) и human-readable блок на stderr (DEBT-09)

## Stories

| # | Story | Depends |
|---|-------|---------|
| 01 | [DEBT-01 — journal + projection](STORY-SCR-CAPY-DEBT-01-journal-and-projection.md) | — |
| 02 | [DEBT-02 — limits + overdue](STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md) | DEBT-01 |
| 03 | [DEBT-03 — CLI ledger ops](STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md) | DEBT-01, DEBT-02 |
| 04 | [DEBT-04 — repay + intent + reconcile](STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md) | DEBT-01, DEBT-03 |
| 05 | [DEBT-05 — sanctions + closure](STORY-SCR-CAPY-DEBT-05-sanctions-closure.md) | DEBT-01, DEBT-03 |
| 06 | [DEBT-06 — tests + manual](STORY-SCR-CAPY-DEBT-06-tests-and-manual.md) | DEBT-01…05 |
| 07 | [DEBT-07 — human decimal amounts](STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md) | DEBT-01…06 |
| 08 | [DEBT-08 — programmatic debt status](STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md) | DEBT-01…07 |
| 09 | [DEBT-09 — human-readable debt summary](STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md) | DEBT-01…08 |

## Epic Goal

- [ ] Durable Debt journal + remainder projection  
- [ ] Limits + Tallinn overdue + create gates  
- [ ] CLI action 6 + ledger ops  
- [ ] Repay with intent/reconcile; action 3 unchanged  
- [ ] Sanctions + resolve-closure  
- [ ] Tests + USER-MANUAL / docs  
- [ ] Human decimal amounts → token raw ledger (DEBT-07)  
- [ ] Programmatic summary/show JSON stdout + analysis-aligned fields (DEBT-08)  
- [ ] Human-readable summary/show on stderr (analysis §0 table) without breaking JSON (DEBT-09)  

## Порядок

DEBT-01 → DEBT-02 → DEBT-03 → (DEBT-04 ∥ DEBT-05) → DEBT-06 → DEBT-07 → DEBT-08 → DEBT-09.

## Вне scope

Проценты за пользование, автоштрафы, device automation, UI, новые смарт-контракты, массовое погашение, автозачёт внешних переводов (REQ §12).
