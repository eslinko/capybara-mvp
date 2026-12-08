# STORY-SCR-CAPY-SRV-05 — GET /api/dashboard

## Meta
- **Key:** `STORY-SCR-CAPY-SRV-05-api-dashboard`
- **Epic:** `EPIC-SCR-CAPY-SRV`
- **Status:** ⛔ Cancelled Soft≠Live · Express dashboard API cancelled · soft CAPY-13 Target Path retarget Soft≠Live
- **Depends:** SRV-02, CAPY-13
- **Blocks:** CAPYUI-03
- **Mockup:** [mockup-02 §6–8](../UX/mockups/mockup-02-capybara-ui-app-shell.md)
- **Execution skill:** `javascript-pro`

## Scope
- `GET /api/dashboard`
- Delegates to `getDashboardData()` from @capybara/core
- Response: `{ balances: { tristan, bastian, pool }, recentActivity: [] }`
- Works in readonly and local modes

## Acceptance Criteria
- [ ] Returns balances + recent activity JSON
- [ ] Readonly mode does not require signing keys
- [ ] Matches CAPY-13 service output shape

## Validation Gate
- [ ] `curl /api/dashboard` smoke test
- [ ] ROADMAP.md #24 → validated
**Validated:** _pending_

## Mockup mapping
| §7 Metrics | balances object |
| §8 Recent Activity | recentActivity array |
