# Capybara — Story execution pipeline

> **Профиль Builder Queue:** `capybara`  
> **Операторский маршрут:** [`docs/methodology/Zeya888-builder-queue/core/workflow.md`](../../../docs/methodology/Zeya888-builder-queue/core/workflow.md)  
> **Runtime plan:** [`.cursor/plans/Capybara_builder.plan.md`](../../../.cursor/plans/Capybara_builder.plan.md)

## SSOT

| Слой | Источник |
|------|----------|
| Backlog stories | `capybara/docs/tasks/backlog-stories/STORY-SCR-*.md` + [`INDEX.md`](backlog-stories/INDEX.md) |
| Runtime infrastructure docs (shaping) | [`scripts/docs/runtime-infrastructure/README.md`](../../../scripts/docs/runtime-infrastructure/README.md) |
| Очередь исполнения | immutable `capybara-active-packages/pkg-*.yaml` |
| Статусы волн | [`bullrun-launch-index.md`](bullrun-launch-index.md) |
| Operator contract | [`capybara-operator-contract.md`](../../../docs/methodology/Zeya888-builder-queue/contracts/capybara-operator-contract.md) |
| Tests CLI | `npx mocha scripts/tests/unit/capybara/**/*.test.js` (`profiles.yaml` → `test_command`) |
| Code zones | CLI: `scripts/lib/capybara/`; UI monolith (planned): `capybara-ui/server/` + `capybara-ui/web/`; docs: `scripts/docs/capybara/` |

## Skill routing (Vue + Node monolith)

| Зона | Skill |
|------|-------|
| `capybara-ui/web/` (Vue 3, Vite) | `vue-expert` |
| `capybara-ui/server/` (Express API) | `javascript-pro` |
| `scripts/lib/capybara/` (CLI) | `javascript-pro` |
| Task README override | как в README |

## Перед batch-run (обязательно)

1. [`bullrun-launch-index.md`](bullrun-launch-index.md) §«Актуальная точка».
2. [`capybara-active-package.current.yaml`](capybara-active-package.current.yaml) → `package_file`.
3. `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify`
4. Backlog story без pipeline epic → **P1.3** (`input_mode=backlog_story`), не P3 Execute.
5. Оператор указал **один** `input_mode` на сессию (contract §4).
6. **Не** вести capybara work через `builder_project: scripts` — см. cross-profile в contract.

## Gate: Story AC

После **последнего** task README в story:

- AC из backlog-файла (`STORY-SCR-CAPY*`, `STORY-SCR-CAPYUI*`) или pipeline story в `epics/…/stories/…`.
- Live verification: mocha capybara unit tests или команды из task README.

## Gate: Epic AC

Если story входит в materialized `EPIC-SCR-01-capybara` — после всех stories эпика проверить Goal и AC в файле эпика.

## Build window

Из корня workspace `DOGEstonia/`:

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --list
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --write-build-window --story-key STORY-SCR-CAPY-05-charge-child-to-pool-with-split
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --write-build-window --window-flat-start 1 --window-flat-end K
```

`K` — из `--list`. `default_input_kind: epic_story_tree`.

## Run-task hard gates

- [`run-task.md`](../../../.cursor/commands/run-task.md) — фазы, checkpoints, acceptance-verification.
- Быстрый gate CLI: `npx mocha scripts/tests/unit/capybara/**/*.test.js --config scripts/tests/.mocharc.json`
- UI (после `capybara-ui/`): `cd capybara-ui && npm test` — по task README.
- Skill: `vue-expert` (UI) / `javascript-pro` (CLI, server) — см. таблицу выше.

## Artifact dates

SSOT: [`builder-artifact-dates.md`](../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md).

- Перед записью дат: `--print-utc-now`
- После P1 scaffold / перед story Done: `--verify --check-dates`

## Run Summary Report

- Формат: `run-summary-YYYYMMDD-HHMM.md` в `capybara/docs/tasks/run-reports/`
- Prefix из `--print-utc-now`; регистрация в bullrun §Run Reports Registry

## Аудит (P4)

Отчёты: `scripts/docs/analysis/`. Якоря — [capybara-operator-contract.md](../../../docs/methodology/Zeya888-builder-queue/contracts/capybara-operator-contract.md) §5.
