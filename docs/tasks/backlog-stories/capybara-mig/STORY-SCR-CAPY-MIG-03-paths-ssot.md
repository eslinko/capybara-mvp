# STORY-SCR-CAPY-MIG-03 — Paths SSOT (env + logs)

## Meta
- **Key:** `STORY-SCR-CAPY-MIG-03-paths-ssot`
- **Epic:** `EPIC-SCR-CAPY-MIG`
- **Status:** 🟢 Done (2026-09-27 cutover)
- **Depends:** MIG-02
- **Blocks:** MIG-04, DOC-02
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Перенести SSOT путей env и журнала в `capybara/`, чтобы CLI и будущий server читали одни и те же файлы.

## Scope
- `env-path.js` → anchor `capybara/.env` (или `capybara/capybara.env`)
- `DEFAULT_LOG_DIR` → `capybara/logs/capybara`
- Copy/migrate existing NDJSON from `scripts/logs/capybara/`
- Copy `capybara.env.example` → `capybara/.env.example`
- Document path layout in ARCHITECTURE (prep for DOC-02)

## Out of scope
- Mongo paths (MDB epic)
- Deleting old scripts paths (MIG-06)

## Change propagation
| File | Change |
|------|--------|
| `packages/core/src/env-path.js` | new anchor |
| `packages/core/src/daily-payments/ndjsonLogReader.js` | DEFAULT_LOG_DIR |
| `capybara/logs/` | migrated NDJSON |
| `capybara/.env.example` | from scripts/capybara.env.example |

## Acceptance Criteria
- [ ] Core resolves env from `capybara/.env`
- [ ] Logs write to `capybara/logs/capybara/`
- [ ] Existing bastian/tristian NDJSON accessible at new path

## Validation Gate
- [ ] Manual: verify log dir path in ndjsonLogReader
- [ ] ROADMAP.md #4 → validated
**Validated:** _pending_

## Mockup mapping
— (infra only)
