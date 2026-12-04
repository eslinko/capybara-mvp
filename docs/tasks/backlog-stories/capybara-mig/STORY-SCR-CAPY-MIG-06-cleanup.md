# STORY-SCR-CAPY-MIG-06 — Cleanup scripts/ copy

## Meta
- **Key:** `STORY-SCR-CAPY-MIG-06-cleanup`
- **Epic:** `EPIC-SCR-CAPY-MIG`
- **Status:** 🟢 Done (2026-09-27 cutover)
- **Depends:** MIG-05
- **Blocks:** DOC-05
- **Closes:** D3 (partial)
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Удалить дубликат кода в `scripts/lib/capybara/` и починить ссылки, чтобы SSOT был только `capybara/packages/core`.

## Scope
- Delete `scripts/lib/capybara/` directory
- Update root `package.json` test scripts (exclude moved capybara tests or add `test:capybara`)
- `rg` audit: fix remaining references to `scripts/lib/capybara` in docs/stories
- Verify deploy_full and other scripts still use their own utils (unchanged)

## Out of scope
- Moving runtime docs (DOC-02)
- Builder pipeline epics paths

## Change propagation
| Path | Change |
|------|--------|
| `scripts/lib/capybara/` | deleted |
| root `package.json` | test script update |
| story/doc links | redirect to packages/core |

## Acceptance Criteria
- [ ] `scripts/lib/capybara/` does not exist
- [ ] `cd capybara && npm test` → 113 passing
- [ ] Root scripts tests still pass (or capybara excluded explicitly)
- [ ] `rg scripts/lib/capybara` — only historical/archive refs with redirect note

## Validation Gate
- [ ] `cd capybara && npm test` → 113 passing
- [ ] `CAPYBARA_ACTION=0 node scripts/capybara.js`
- [ ] ROADMAP.md #7 → validated
**Validated:** _pending_

## Mockup mapping
— (infra only)
