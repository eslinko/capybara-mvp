# STORY-SCR-CAPY-MIG-05 — CLI entry + scripts shim

## Meta
- **Key:** `STORY-SCR-CAPY-MIG-05-cli-shim`
- **Epic:** `EPIC-SCR-CAPY-MIG`
- **Status:** 🟢 Done (2026-09-27 cutover)
- **Depends:** MIG-04
- **Blocks:** MIG-06, SRV-02
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Оператор продолжает запускать `node scripts/capybara.js`, но код живёт в `capybara/cli/capybara.js`.

## Scope
- `capybara/cli/capybara.js` — main CLI (from `scripts/capybara.js` logic)
- `scripts/capybara.js` — thin shim: `require('../capybara/cli/capybara.js')`
- Optional: `"bin": { "capybara": "./cli/capybara.js" }` in capybara package.json
- `npm run cli` script in capybara root

## Out of scope
- Removing old scripts/lib/capybara (MIG-06)
- Web/API entry points

## Change propagation
| File | Change |
|------|--------|
| `capybara/cli/capybara.js` | new entry |
| `scripts/capybara.js` | shim (~5 lines) |

## Acceptance Criteria
- [ ] `CAPYBARA_ACTION=0 node scripts/capybara.js` exits 0 with health output
- [ ] `cd capybara && npm run cli` works with env vars
- [ ] Operator workflow unchanged (same env var names)

## Validation Gate
- [ ] `CAPYBARA_ACTION=0 node scripts/capybara.js`
- [ ] ROADMAP.md #6 → validated
**Validated:** _pending_

## Mockup mapping
— (infra only)
