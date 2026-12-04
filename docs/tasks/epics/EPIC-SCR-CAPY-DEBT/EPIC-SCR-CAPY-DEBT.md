# EPIC-SCR-CAPY-DEBT — Child debt accounting (Capybara CLI)

> **Профиль:** debt · **Префикс story:** `STORY-SCR-CAPY-DEBT-01..09`  
> **Backlog source:** [EPIC-SCR-CAPY-DEBT.md](../../backlog-stories/capybara-debt/EPIC-SCR-CAPY-DEBT.md)  
> **Parent REQ:** [`../../../requirements/01-child-debt-accounting.md`](../../../requirements/01-child-debt-accounting.md)  
> **Architecture:** [`../../../architecture/01-child-debt-accounting/00-overview.md`](../../../architecture/01-child-debt-accounting/00-overview.md)  
> **Roadmap:** [ROADMAP.md](../../backlog-stories/ROADMAP.md) · Phase J  
> **Active pkg (wave DEBT-09 Done P3 2026-11-09T13:52:34Z):** `pkg-000043-20261109-capy-debt-09-human-readable-debt-summary`

## Зачем

Учёт долгов ребёнка перед семейным пулом в существующем CLI: журнал обязательств отдельно от payment NDJSON, лимиты, погашение в тот же пул, санкции и сверка pending-переводов — без новых сервисов/БД/контрактов (REQ §12 OOS).

## Архитектурный контракт (locked tech-arch)

- Отдельный Debt NDJSON, per-child под accounting scope
- Одно `CAPYBARA_ACTION` (**6**) + env sub-op
- Limits: file SSOT + optional env overrides; fail-closed
- Repay: reuse `CapyToken` / confirm / mock — **не** action 3; intent в Debt journal
- Ownership: limits example в Git; working limits + journals local

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [DEBT-01 — journal + projection](stories/STORY-SCR-CAPY-DEBT-01-journal-and-projection/STORY-SCR-CAPY-DEBT-01-journal-and-projection.md) | — | pipeline | 🟢 Done (P3 2026-10-26T20:08:14Z) |
| 02 | [DEBT-02 — limits + overdue](stories/STORY-SCR-CAPY-DEBT-02-limits-and-overdue/STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md) | DEBT-01 | pipeline | 🟢 Done (P3 2026-10-26T20:32:25Z) |
| 03 | [DEBT-03 — CLI ledger ops](stories/STORY-SCR-CAPY-DEBT-03-cli-ledger-ops/STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md) | DEBT-01, DEBT-02 | pipeline | 🟢 Done (P3 2026-10-26T20:49:26Z) |
| 04 | [DEBT-04 — repay + intent + reconcile](stories/STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile/STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md) | DEBT-01, DEBT-03 | pipeline | 🟢 Done (P3 2026-10-26T21:04:23Z) |
| 05 | [DEBT-05 — sanctions + closure](stories/STORY-SCR-CAPY-DEBT-05-sanctions-closure/STORY-SCR-CAPY-DEBT-05-sanctions-closure.md) | DEBT-01, DEBT-03 | pipeline | 🟢 Done (P3 2026-10-26T21:33:55Z) |
| 06 | [DEBT-06 — tests + manual](stories/STORY-SCR-CAPY-DEBT-06-tests-and-manual/STORY-SCR-CAPY-DEBT-06-tests-and-manual.md) | DEBT-01…05 | pipeline | 🟢 Done (P3 2026-10-27T07:21:32Z) |
| 07 | [DEBT-07 — human decimal amounts](stories/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md) | DEBT-01…06 | pipeline | 🟢 Done |
| 08 | [DEBT-08 — programmatic debt status](stories/STORY-SCR-CAPY-DEBT-08-programmatic-debt-status/STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md) | DEBT-01…07 | pipeline | 🟢 Done |
| 09 | [DEBT-09 — human-readable debt summary](stories/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md) | DEBT-01…08 | pipeline | 🟢 Done |

## Epic Goal

- [ ] Durable Debt journal + remainder projection
- [ ] Limits + Tallinn overdue + create gates
- [ ] CLI action 6 + ledger ops
- [ ] Repay with intent/reconcile; action 3 unchanged
- [ ] Sanctions + resolve-closure
- [ ] Tests + USER-MANUAL / docs

## Порядок

01 → 02 → 03 → (04 ∥ 05) → 06 → 07 → 08 → 09.
