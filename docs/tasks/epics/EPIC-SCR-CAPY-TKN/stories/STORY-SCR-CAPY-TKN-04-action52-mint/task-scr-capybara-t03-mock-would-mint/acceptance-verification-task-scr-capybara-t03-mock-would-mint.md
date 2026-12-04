# Acceptance verification — task-scr-capybara-t03-mock-would-mint

- **Result:** PASS
- **Date:** 2026-10-13T13:02:53Z

Mock mode logs `[MOCK] would mint 1 to <deployer>` and returns `{ ok: true, mock: true, wouldMint: true }`. `ethers.Contract` is not constructed. `provider.sendTransaction` is not called.
