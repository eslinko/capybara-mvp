# Acceptance verification — task-scr-capybara-t04-manual-smoke-gate

- **Result:** PASS
- **Date:** 2026-10-12T10:28:20Z

## Checklist

- Form renders in the browser (`$CAPY Token Mint`, PK textarea, to, amount, gas, Mint).
- Info-box address equals config `CAPY_TOKEN_ADDRESS`.
- Invalid PK (`not-a-key`) returns the RU private-key error in a DOM smoke; button is not left disabled.
- Live Polygon mint not run (no owner key in this session).
- `deploy.js` and `delpoy-family-token.js` not edited.
- `cd capybara && npm test` → 147 passing.
