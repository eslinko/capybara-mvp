# STORY-SCR-CAPY-MIG-04 — Move unit tests

## Meta
- **Key:** `STORY-SCR-CAPY-MIG-04-move-tests`
- **Epic:** `EPIC-SCR-CAPY-MIG`
- **Status:** 🟢 Done (2026-09-27 cutover)
- **Depends:** MIG-03
- **Blocks:** MIG-05, CAPY-06
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Перенести 13 test files и добиться **113 passing** в новом расположении — главный quality gate миграции.

## Scope
- `scripts/tests/unit/capybara/*.test.js` → `capybara/tests/unit/`
- `capybara/tests/.mocharc.json`
- Update require paths to `@capybara/core` / relative src
- `hardhat-isolation.test.js` still passes

## Out of scope
- New product tests (CORE epic)
- Root package.json cleanup (MIG-06)

## Change propagation
| From | To |
|------|-----|
| `scripts/tests/unit/capybara/` | `capybara/tests/unit/` |
| test require paths | `packages/core/src/` |

## Acceptance Criteria
- [ ] 13 test files under `capybara/tests/unit/`
- [ ] `cd capybara && npm test` → **113 passing**
- [ ] No dependency on `scripts/lib/capybara` in tests

## Validation Gate
- [ ] `cd capybara && npm test` → 113 passing
- [ ] ROADMAP.md #5 → validated
**Validated:** _pending_

## Mockup mapping
— (infra only)
