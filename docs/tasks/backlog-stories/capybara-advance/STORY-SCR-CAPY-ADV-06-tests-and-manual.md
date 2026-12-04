# STORY-SCR-CAPY-ADV-06 — Tests + USER-MANUAL / docs

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-06-tests-and-manual`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T17:58:00Z) · [pipeline](../../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-06-tests-and-manual/) · pkg-000049 · gate PASS
- **Parent REQ:** [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) §9; AC matrix offline
- **Architecture:** [`../../architecture/02-activity-payout-advance/00-overview.md`](../../architecture/02-activity-payout-advance/00-overview.md)
- **Depends:** ADV-01…05
- **Blocks:** Epic Goal close
- **Execution skill:** `test-master` + `code-documenter`

## Scope
- Offline/mock suite covering AC-01…12 where automatable; no auto live transfers.
- Update USER-MANUAL / LOGGING / ARCHITECTURE pointers for action 7 + `ADVANCE_ID` + advance journal paths.
- Regression: Debt action 6 + journals unchanged by advance ops (AC-11).

## Out of scope
- Activating pkg yaml; NEW STORY beyond package.

## Verified current state
- Gate: `cd capybara && npm test`
- Manual: `capybara/docs/manuals/USER-MANUAL.md`

## Acceptance Criteria
- [x] AC matrix documented + tested where possible; `npm test` green
- [x] Manual documents action 7 ops + action 4 ADVANCE_ID preflight formula
- [x] LOGGING: `logs/capybara/advance/…`

## Точки в коде / docs
- `tests/unit/*advance*`
- `docs/manuals/USER-MANUAL.md`, `docs/LOGGING.md`, `docs/ARCHITECTURE.md`

## Dependencies
ADV-01…05.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Offline suite + mock fixtures | AC-01…12 где automatable; isolated mock Advance data. **Arch:** Verify |
| t02 | Regression Debt / action 4 без ID | AC-03/11; Debt journals untouched. **Arch:** Coexistence |
| t03 | USER-MANUAL | Action **7** + ADVANCE_ID preflight. **Arch:** Runtime |
| t04 | LOGGING.md | Пути Advance journal. **Arch:** Ownership |
| t05 | ARCHITECTURE.md pointer | Ссылка на `docs/architecture/02-activity-payout-advance/`. **Arch:** overview |
| t06 | npm test gate | `cd capybara && npm test` green |

## Validation Gate
- [x] `cd capybara && npm test` green after ADV suite
