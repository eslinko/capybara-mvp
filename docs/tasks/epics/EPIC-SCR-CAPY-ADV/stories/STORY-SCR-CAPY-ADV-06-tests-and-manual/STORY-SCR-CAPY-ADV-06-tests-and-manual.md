# STORY-SCR-CAPY-ADV-06 — Tests + USER-MANUAL / docs

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-06-tests-and-manual`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T17:58:00Z)
- **Parent REQ:** [`../../../../../requirements/02-activity-payout-advance.md`](../../../../../requirements/02-activity-payout-advance.md) §9; AC matrix offline
- **Architecture:** [`../../../../../architecture/02-activity-payout-advance/00-overview.md`](../../../../../architecture/02-activity-payout-advance/00-overview.md)
- **Depends:** ADV-01…05
- **Blocks:** Epic Goal close
- **Execution skill:** `test-master` + `code-documenter`
- **source:** `backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-06-tests-and-manual.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-06-tests-and-manual.md`
- **Package:** `pkg-000049-20261110-capy-adv-06-tests-and-manual`

Модули остаются CommonJS. Сьют — mocha через `cd capybara && npm test`. Боевые переводы автоматически не гонять.

## Scope
- Offline/mock suite covering AC-01…12 where automatable; no auto live transfers.
- Update USER-MANUAL / LOGGING / ARCHITECTURE pointers for action 7 + `ADVANCE_ID` + advance journal paths.
- Regression: Debt action 6 + journals unchanged by advance ops (AC-11).

## Out of scope
- Activating pkg yaml; NEW STORY beyond package.

## Acceptance Criteria
- [x] AC matrix documented + tested where possible; `npm test` green
- [x] Manual documents action 7 ops + action 4 ADVANCE_ID preflight formula
- [x] LOGGING: `logs/capybara/advance/…`

## Точки в коде / docs
- `tests/unit/*advance*`
- `docs/manuals/USER-MANUAL.md`, `docs/LOGGING.md`, `docs/ARCHITECTURE.md`

## Dependencies
ADV-01…05.

## Task queue (pkg-000049)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-offline-suite-mock-fixtures](task-scr-capybara-t01-offline-suite-mock-fixtures/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-regression-debt-action4-without-id](task-scr-capybara-t02-regression-debt-action4-without-id/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-user-manual](task-scr-capybara-t03-user-manual/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-logging-advance-paths](task-scr-capybara-t04-logging-advance-paths/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-architecture-pointer](task-scr-capybara-t05-architecture-pointer/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-npm-test-gate](task-scr-capybara-t06-npm-test-gate/README.md) | 🟢 Done |

## Validation Gate
- [x] `cd capybara && npm test` green after ADV suite

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ADV-06-tests-and-manual.md](story-acceptance-gate-STORY-SCR-CAPY-ADV-06-tests-and-manual.md)
