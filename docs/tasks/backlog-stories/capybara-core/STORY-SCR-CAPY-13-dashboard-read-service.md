# STORY-SCR-CAPY-13 — Dashboard read service

## Meta
- **Key:** `STORY-SCR-CAPY-13-dashboard-read-service`
- **Epic:** `EPIC-SCR-CAPY-CORE`
- **Status:** 🔵 Backlog
- **Depends:** CAPY-06
- **Blocks:** SRV-05, CAPYUI-03
- **Closes:** T3
- **Mockup:** [mockup-02 §6–8](../UX/mockups/mockup-02-capybara-ui-app-shell.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми слovами
Dashboard нужны балансы Tristan/Bastian, Family Pool и recent activity — read-only, без private keys в readonly mode.

## Scope
- `getDashboardData()` in core
- Balances: per child + aggregated pool (sum or configured pool address)
- Recent activity: last N tx journal rows (exclude day)
- Connection health from provider (optional in readonly: cached/stale ok)
- Readonly: no key-dependent writes

## Acceptance Criteria
- [ ] Returns balances formatted with decimals
- [ ] Recent activity matches journal v2 export
- [ ] Works in readonly without PRIVATE_KEY (balances from RPC or graceful degrade)
- [ ] Unit tests with mocked token

## Validation Gate
- [ ] `cd capybara && npm test`
- [ ] ROADMAP.md #19 → validated
**Validated:** _pending_

## Mockup mapping
| Mockup § | AC |
|----------|-----|
| §7 Metrics balances | tristan, bastian, pool |
| §8 Recent Activity | last N rows |
