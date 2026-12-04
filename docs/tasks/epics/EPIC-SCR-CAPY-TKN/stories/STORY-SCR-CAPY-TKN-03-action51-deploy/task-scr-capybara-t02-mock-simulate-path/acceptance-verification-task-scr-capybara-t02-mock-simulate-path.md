# Acceptance verification — task-scr-capybara-t02-mock-simulate-path

- **Result:** PASS
- **Date:** 2026-10-13T12:41:41Z

Mock mode logs `[MOCK] would deploy CapybaraToken from <deployer>` and returns `{ ok: true, mock: true, wouldDeploy: true }`. `ContractFactory` is not constructed. `provider.sendTransaction` is not called.
