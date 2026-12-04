# Acceptance verification — task-scr-capybara-t01-deployer-env-normalize

- **Result:** PASS
- **Date:** 2026-10-13T11:13:26Z

`capybara/.env.example` lists `DEPLOYER_ADDRESS` and `DEPLOYER_PRIVATE_KEY`. `buildConfigFromEnv` stores `deployer.privateKey` via `normalizePrivateKey`. Missing deployer on action 51 returns `DEPLOYER_ADDRESS is required` and `DEPLOYER_PRIVATE_KEY is required`.
