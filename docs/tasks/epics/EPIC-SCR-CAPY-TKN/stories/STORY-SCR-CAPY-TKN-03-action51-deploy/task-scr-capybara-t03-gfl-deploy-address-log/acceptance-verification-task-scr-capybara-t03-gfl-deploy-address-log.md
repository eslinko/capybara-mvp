# Acceptance verification — task-scr-capybara-t03-gfl-deploy-address-log

- **Result:** PASS
- **Date:** 2026-10-13T12:41:41Z

A mocked `ContractFactory.deploy` plus `waitForDeployment` returns the contract address. The log and `instruction` include `CAPY_TOKEN_ADDRESS=<address>`. The action does not write `.env`. Journal shape `token_deployed` is on the result; flush stays TKN-05.
