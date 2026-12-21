# Acceptance verification — t07-mhard11-spot-regression-verify

- **Verified:** `2026-12-21T13:10:09Z`
- **Package:** pkg-000219 (satellite) · tip pkg-000218
- **Phase:** P6 CLOSED Soft≠Live · **F-COV-01** closed (honest spot — **≠** full suite Pass)

## Command

```bash
cd capybara && npx mocha tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js
```

## Result (honest)

- **6** passing · **1** pending (t02b) · **1** failing
- Fail: `t01 Soft` — `Error: Invalid Chai property: rejected` @ `mhard11-host-fs-limits-catalog-regression-soft.test.js:76` (harness; pre-existing · not introduced by SOA-22)
- Relevant mutate path: `t03 Soft: debt.sanction_add EDEBT_LIMITS` — **pass** (DEBT_ / limits contour)
- **≠** invent MHARD-11 full green · SOA-22 seam not regressed on sanction_add spot