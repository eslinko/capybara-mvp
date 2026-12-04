# Acceptance verification — task-scr-capybara-t02-membership-invariants

- **Result:** PASS
- **Date:** 2026-11-19T21:50:19Z

`roles.js` rejects non-parent/child. `MembershipStore` blocks address role conflict (`EMEMBERSHIP_ADDRESS_ROLE_CONFLICT`). `changeRole`/`setRole` throw (`EMEMBERSHIP_ROLE_IMMUTABLE`). Evidence: `tests/unit/membership-actor-context.test.js`.
