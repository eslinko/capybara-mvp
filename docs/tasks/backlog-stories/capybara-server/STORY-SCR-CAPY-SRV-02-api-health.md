# STORY-SCR-CAPY-SRV-02 — GET /api/health

## Meta
- **Key:** `STORY-SCR-CAPY-SRV-02-api-health`
- **Epic:** `EPIC-SCR-CAPY-SRV`
- **Status:** ⛔ Cancelled Soft≠Live · host /health Present Soft≠Live · Express /api track cancelled
- **Depends:** SRV-01, MIG-05
- **Blocks:** CAPYUI-00, SRV-05
- **Mockup:** [mockup-02 connection status](../UX/mockups/mockup-02-capybara-ui-app-shell.md)
- **Execution skill:** `javascript-pro`

## Scope
- Route `GET /api/health`
- Response: `{ uiMode, chainId, tokenAddress, connectionStatus, mode }`
- Local: delegate to CapybaraRouter action 0 summary (no key leakage)
- Readonly: no private key access; connectionStatus from RPC ping or static

## Acceptance Criteria
- [ ] `curl /api/health` returns JSON 200
- [ ] `connectionStatus`: Connected|Offline per mockup-02
- [ ] Readonly mode works without PARENT_PRIVATE_KEY

## Validation Gate
- [ ] `curl localhost:PORT/api/health`
- [ ] ROADMAP.md #21 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-02 header | connectionStatus field |
