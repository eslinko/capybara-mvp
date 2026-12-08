# STORY-SCR-CAPY-SRV-01 — Server package scaffold

## Meta
- **Key:** `STORY-SCR-CAPY-SRV-01-server-scaffold`
- **Epic:** `EPIC-SCR-CAPY-SRV`
- **Status:** ⛔ Cancelled Soft≠Live · superseded by REQ-07 HOST Soft≠Live
- **Depends:** MIG-01
- **Blocks:** SRV-02..05, CAPYUI-00
- **Execution skill:** `javascript-pro`

## Scope
- `capybara/packages/server/package.json` — name `@capybara/server`, depends on `@capybara/core`
- Express app factory `src/app.js`
- Bootstrap `src/index.js` — PORT from env
- `CAPYBARA_UI_MODE=readonly|local` config module
- Serves placeholder static (empty `public/` or stub)
- Dev script `npm run dev`

## Acceptance Criteria
- [ ] Server starts on configured PORT
- [ ] Reads CAPYBARA_UI_MODE
- [ ] `npm start` in packages/server works

## Validation Gate
- [ ] Server starts without error
- [ ] ROADMAP.md #20 → validated
**Validated:** _pending_

## Mockup mapping
—
