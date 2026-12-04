# STORY-SCR-CAPY-MIG-01 — Monorepo scaffold

## Meta
- **Key:** `STORY-SCR-CAPY-MIG-01-monorepo-scaffold`
- **Epic:** `EPIC-SCR-CAPY-MIG`
- **Status:** 🟢 Done (2026-09-27 cutover)
- **Depends:** —
- **Blocks:** MIG-02, SRV-01
- **Closes:** C3
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Создать каркас monorepo `capybara/` с workspaces, чтобы дальше переносить код из `scripts/` без изменения поведения.

## Scope
- `capybara/package.json` — workspaces `packages/*`
- `capybara/packages/core/package.json` — name `@capybara/core`
- Scripts: `"test"`, `"cli"`
- DevDependencies: mocha, sinon, chai (как в корневом package.json)
- Core dependencies: `ethers` ^6.x

## Out of scope
- Перенос исходников (MIG-02)
- HTTP server / Vue (SRV, CAPYUI)

## Change propagation
| Path | Change |
|------|--------|
| `capybara/package.json` | new |
| `capybara/packages/core/package.json` | new |

## Acceptance Criteria
- [ ] `capybara/package.json` defines workspaces
- [ ] `cd capybara && npm install` succeeds
- [ ] `cd capybara && npm test` runs (0 tests ok)

## Validation Gate
- [ ] `cd capybara && npm install && npm test`
- [ ] ROADMAP.md #2 → validated
- [ ] INDEX.md synced
**Validated:** _pending_

## Mockup mapping
— (infra only)
