# STORY-SCR-CAPY-MIG-02 — Move core sources

## Meta
- **Key:** `STORY-SCR-CAPY-MIG-02-move-core-sources`
- **Epic:** `EPIC-SCR-CAPY-MIG`
- **Status:** 🟢 Done (2026-09-27 cutover)
- **Depends:** MIG-01
- **Blocks:** MIG-03
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Физически перенести 22 файла capybara core и 3 shared utils в `packages/core/src/`, обновив require-пути.

## Scope
- `scripts/lib/capybara/**` → `capybara/packages/core/src/**`
- Vendoring: Logger, RateLimitHelpers, RpcProviderManager → `src/lib/infrastructure/`
- Update all internal `require` paths per [plan §4.2](../../analysis/plan-migration-scripts-to-capybara-2026-07-07.md)
- `packages/core/src/index.js` — export CapybaraRouter

## Out of scope
- env/logs path changes (MIG-03)
- Deleting scripts copy (MIG-06)

## Change propagation
| From | To |
|------|-----|
| `scripts/lib/capybara/*` | `packages/core/src/*` |
| `scripts/lib/utils/Logger.js` | `packages/core/src/lib/infrastructure/Logger.js` |
| `scripts/lib/utils/RateLimitHelpers.js` | `…/RateLimitHelpers.js` |
| `scripts/lib/utils/RpcProviderManager.js` | `…/RpcProviderManager.js` |

## Acceptance Criteria
- [ ] 22 capybara files present under `packages/core/src/`
- [ ] grep `packages/core`: zero `require('...scripts/...')`
- [ ] `CapybaraRouter` importable from `@capybara/core`

## Validation Gate
- [ ] `rg "require\\(.*scripts" capybara/packages/core` → no matches
- [ ] ROADMAP.md #3 → validated
**Validated:** _pending_

## Mockup mapping
— (infra only)
