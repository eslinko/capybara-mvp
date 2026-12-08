# STORY-SCR-CAPYUI-03 — Dashboard

## Meta
- **Key:** `STORY-SCR-CAPYUI-03-dashboard`
- **Epic:** `EPIC-SCR-CAPYUI`
- **Status:** ⛔ Cancelled Soft≠Live · SPA dashboard superseded Soft≠Live · soft CAPY-13 core read Soft≠Live
- **Depends:** SRV-05, CAPYUI-00
- **Closes:** C2, T3
- **Mockup:** [mockup-02](../UX/mockups/mockup-02-capybara-ui-app-shell.md), [mockup-02a](../UX/mockups/mockup-02a-capybara-ui-app-shell-states.md)
- **Execution skill:** `vue-expert`

## Зачем простыми слovами
Home page: Quick Actions cards, Metrics (balances), Recent Activity — по mockup-02.

## Scope
- Route `/` (Dashboard)
- Quick Actions: 5 cards linking to `/actions` with hash/scroll to card
- Metrics: Tristan Balance, Bastian Balance, Family Pool — avatars per mockup-02 §7
- Recent Activity: list from GET /api/dashboard
- States: loading, empty, error (mockup-02a)
- Data from SRV-05 only

## Acceptance Criteria
- [ ] Balances display with $CAPY unit
- [ ] Quick Actions navigate to Actions page
- [ ] Recent Activity shows last N journal rows
- [ ] Empty/error states match mockup-02a

## Validation Gate
- [ ] Manual smoke vs mockup-02 layout
- [ ] ROADMAP.md #27 → validated
**Validated:** _pending_

## Mockup mapping
| §6 Quick Actions | 5 cards |
| §7 Metrics | 3 balance cards |
| §8 Recent Activity | activity list |
| mockup-02a | loading/empty/error |
