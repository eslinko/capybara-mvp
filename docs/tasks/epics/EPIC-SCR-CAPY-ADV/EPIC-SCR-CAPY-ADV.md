# EPIC-SCR-CAPY-ADV — Activity payout advance (Capybara CLI)

> **Профиль:** advance · **Префикс story:** `STORY-SCR-CAPY-ADV-01..06`  
> **Backlog source:** [EPIC-SCR-CAPY-ADV.md](../../backlog-stories/capybara-advance/EPIC-SCR-CAPY-ADV.md)  
> **Parent REQ:** [`../../../requirements/02-activity-payout-advance.md`](../../../requirements/02-activity-payout-advance.md)  
> **Architecture:** [`../../../architecture/02-activity-payout-advance/00-overview.md`](../../../architecture/02-activity-payout-advance/00-overview.md)  
> **Active pkg (wave ADV-06 Done P3 2026-11-10T17:58:00Z):** `pkg-000049-20261110-capy-adv-06-tests-and-manual`

## Зачем

Аванс CAPY ребёнку до финальной валидации активности: отдельный журнал обязательств. ADV-01, ADV-02, ADV-03, ADV-04, ADV-05 и ADV-06 Done.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [ADV-01 — journal + projection](stories/STORY-SCR-CAPY-ADV-01-journal-and-projection/STORY-SCR-CAPY-ADV-01-journal-and-projection.md) | — | pipeline | 🟢 Done |
| 02 | [ADV-02 — limits config](stories/STORY-SCR-CAPY-ADV-02-limits-config/STORY-SCR-CAPY-ADV-02-limits-config.md) | ADV-01 | pipeline | 🟢 Done |
| 03 | [ADV-03 — CLI issue/forgive/status](stories/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md) | ADV-01, ADV-02 | pipeline | 🟢 Done |
| 04 | [ADV-04 — settle-helper manual](stories/STORY-SCR-CAPY-ADV-04-settle-helper-manual/STORY-SCR-CAPY-ADV-04-settle-helper-manual.md) | ADV-01, ADV-03 | pipeline | 🟢 Done |
| 05 | [ADV-05 — action 4 hook](stories/STORY-SCR-CAPY-ADV-05-action4-advance-hook/STORY-SCR-CAPY-ADV-05-action4-advance-hook.md) | ADV-04 | pipeline | 🟢 Done |
| 06 | [ADV-06 — tests + manual](stories/STORY-SCR-CAPY-ADV-06-tests-and-manual/STORY-SCR-CAPY-ADV-06-tests-and-manual.md) | ADV-01…05 | pipeline | 🟢 Done |

## Epic Goal

- [ ] Durable Advance journal + remainder projection
- [ ] Limits fail-closed + override
- [ ] CLI action 7 + issue/forgive/summary/show
- [ ] Settle-helper + manual settle + intent
- [ ] Action 4 ADVANCE_ID preflight + combined preview
- [ ] Tests + USER-MANUAL / docs

## Порядок

01 → 02 → 03 → 04 → 05 → 06.
