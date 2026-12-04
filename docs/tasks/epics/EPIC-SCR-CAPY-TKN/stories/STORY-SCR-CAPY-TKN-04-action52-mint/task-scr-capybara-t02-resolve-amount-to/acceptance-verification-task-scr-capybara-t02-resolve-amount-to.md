# Acceptance verification — task-scr-capybara-t02-resolve-amount-to

- **Result:** PASS
- **Date:** 2026-10-13T13:02:53Z

Empty `CAPYBARA_AMOUNT` throws `CAPYBARA_AMOUNT не задан`. Human `1` parses to `100000000` wei (decimals 8). Empty `CAPYBARA_TO` uses the deployer address. A non-address `CAPYBARA_TO` throws `CAPYBARA_TO не является адресом`.
