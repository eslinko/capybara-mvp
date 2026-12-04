# STORY-SCR-CAPY-DEBT-06 — Tests + USER-MANUAL / docs

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-06-tests-and-manual`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-27T07:21:32Z) · pkg-000040 · gate PASS · npm test 259 · [pipeline](../../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-06-tests-and-manual/STORY-SCR-CAPY-DEBT-06-tests-and-manual.md)
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) §11–§12, AC-18/23/24
- **Architecture:** [`../../architecture/01-child-debt-accounting/00-overview.md`](../../architecture/01-child-debt-accounting/00-overview.md)
- **Depends:** DEBT-01…05
- **Blocks:** Epic Goal close
- **Execution skill:** `test-master` + `code-documenter`

## Scope
- Offline unit suite covering AC matrix where automatable; isolated mock fixtures (REQ §10.3, AC-18).
- Regression: action 2/3 behavior unchanged (AC-24); no silent mix across scope (AC-23).
- Update USER-MANUAL.md, LOGGING.md, ARCHITECTURE.md (и/или link to architecture package) с примерами всех §9 ops включая action **6**.
- No auto live transfers in CI (REQ §12).

## Out of scope
- NEW STORY beyond this package; activating pkg yaml.

## Verified current state
- Gate pattern: `cd capybara && npm test`.
- Manual: `capybara/docs/manuals/USER-MANUAL.md`.

## Acceptance Criteria
- [x] AC-18, AC-23, AC-24 documented + tested where possible
- [x] Manual examples: partial repay/forgive, sanctions, reconcile, action 6
- [x] `npm test` green

## Точки в коде / docs
- `tests/unit/*debt*`
- `docs/manuals/USER-MANUAL.md`, `docs/LOGGING.md`, `docs/ARCHITECTURE.md`

## Dependencies
DEBT-01…05.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Offline suite + mock fixtures | AC-18/23/24 где automatable; isolated mock Debt data. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify; [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) coexistence |
| t02 | Regression action 2/3 | Behavior unchanged; charge не settles Debt. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Coexistence; [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) |
| t03 | USER-MANUAL | Action **6** + все §9 ops (repay/forgive/sanctions/reconcile). **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Runtime |
| t04 | LOGGING.md | Пути Debt journal (`logs/capybara/debt/…`). **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Ownership |
| t05 | ARCHITECTURE.md pointer | Ссылка на `docs/architecture/01-child-debt-accounting/`. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) |
| t06 | npm test gate | `cd capybara && npm test` green. **Arch:** Verify |

## Validation Gate
- [x] `cd capybara && npm test` — 259 passing (2026-10-27T07:21:32Z)
