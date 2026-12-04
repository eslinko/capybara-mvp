# EPIC-SCR-CAPY-MIG — Extract Capybara core to `capybara/` monorepo

> **Профиль:** migration · **Префикс story:** `STORY-SCR-CAPY-MIG-*`  
> **План:** [plan-migration-scripts-to-capybara-2026-07-07.md](../../analysis/plan-migration-scripts-to-capybara-2026-07-07.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · stories #2–7

## Зачем

Перенести код из `scripts/lib/capybara/` (22 файла) и 113 unit tests в standalone monorepo `capybara/packages/core`, сохранив поведение CLI через shim `scripts/capybara.js`.

## Stories

| # | Story | Суть |
|---|-------|------|
| 01 | [MIG-01 — monorepo scaffold](STORY-SCR-CAPY-MIG-01-monorepo-scaffold.md) | `package.json` workspaces, `packages/core` |
| 02 | [MIG-02 — move core sources](STORY-SCR-CAPY-MIG-02-move-core-sources.md) | 22 файла + 3 infrastructure utils |
| 03 | [MIG-03 — paths SSOT](STORY-SCR-CAPY-MIG-03-paths-ssot.md) | env, logs, migrate NDJSON |
| 04 | [MIG-04 — move tests](STORY-SCR-CAPY-MIG-04-move-tests.md) | 13 test files, 113 passing |
| 05 | [MIG-05 — CLI + shim](STORY-SCR-CAPY-MIG-05-cli-shim.md) | `capybara/cli/capybara.js` + shim |
| 06 | [MIG-06 — cleanup](STORY-SCR-CAPY-MIG-06-cleanup.md) | remove `scripts/lib/capybara` |

## Epic Goal

- [ ] `cd capybara && npm test` → 113 passing
- [ ] `CAPYBARA_ACTION=0 node scripts/capybara.js` works via shim
- [ ] Zero `require('...scripts/...')` in `packages/core`

## Вне scope

- Journal v2, ProductAction, HTTP API, Vue UI, MongoDB — отдельные эпики (CORE, SRV, CAPYUI, DATA).
- Изменение бизнес-логики actions 0–3.

## Порядок

MIG-01 → 02 → 03 → 04 → 05 → 06 (строго последовательно).
