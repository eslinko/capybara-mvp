# STORY-SCR-CAPY-DEBT-06 — Tests + USER-MANUAL / docs

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-06-tests-and-manual`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-27T07:21:32Z)
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) §11–§12, AC-18/23/24
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/00-overview.md`](../../../../../architecture/01-child-debt-accounting/00-overview.md)
- **Depends:** DEBT-01…05
- **Blocks:** Epic Goal close
- **Execution skill:** `test-master` + `code-documenter`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-06-tests-and-manual.md`
- **Package:** `pkg-000040-20261026-capy-debt-06-tests-and-manual`

Tests stay mocha + chai and CommonJS. Do not switch the suite to Jest. Do not change `ChargeToPoolAction.js` behavior.

## Scope
- Offline unit suite covering AC matrix where automatable; isolated mock fixtures (REQ §10.3, AC-18).
- Regression: action 2/3 behavior unchanged (AC-24); no silent mix across scope (AC-23).
- Update USER-MANUAL.md, LOGGING.md, ARCHITECTURE.md (и/или link to architecture package) с примерами всех §9 ops включая action **6**.
- No auto live transfers in CI (REQ §12).

## Out of scope
- NEW STORY beyond this package; activating pkg yaml as product work.
- Device automation. Live transfers in CI.
- Changing the blockscan sentence: `blockscan forces a full RPC scan even when a key is set.`

## Acceptance Criteria
- [x] AC-18, AC-23, AC-24 documented + tested where possible
- [x] Manual examples: partial repay/forgive, sanctions, reconcile, action 6
- [x] `npm test` green

## Точки в коде / docs
- `tests/unit/*debt*`
- `docs/manuals/USER-MANUAL.md`, `docs/LOGGING.md`, `docs/ARCHITECTURE.md`

## Dependencies
DEBT-01…05.

## Task queue (pkg-000040)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-offline-suite-mock-fixtures](task-scr-capybara-t01-offline-suite-mock-fixtures/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-regression-action-2-3](task-scr-capybara-t02-regression-action-2-3/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-user-manual-action-6](task-scr-capybara-t03-user-manual-action-6/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-logging-debt-journal](task-scr-capybara-t04-logging-debt-journal/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-architecture-pointer](task-scr-capybara-t05-architecture-pointer/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-npm-test-gate](task-scr-capybara-t06-npm-test-gate/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-story-acceptance-verification](task-scr-capybara-t07-story-acceptance-verification/README.md) | 🟢 Done |
| t08 | [task-scr-capybara-t08-manual-remaining-ops](task-scr-capybara-t08-manual-remaining-ops/README.md) | 🟢 Done |
| t09 | [task-scr-capybara-t09-debtpath-href](task-scr-capybara-t09-debtpath-href/README.md) | 🟢 Done |

## Validation Gate
- [x] `cd capybara && npm test` — 259 passing (2026-10-27T07:21:32Z)

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-06-tests-and-manual.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
