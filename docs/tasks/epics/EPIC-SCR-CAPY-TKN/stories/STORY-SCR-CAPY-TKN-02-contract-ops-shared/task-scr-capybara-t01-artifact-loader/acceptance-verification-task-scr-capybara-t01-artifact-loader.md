# Acceptance verification — task-scr-capybara-t01-artifact-loader

- **Result:** PASS
- **Date:** 2026-10-13T12:19:50Z

`loadCapybaraTokenArtifact` reads `artifacts/contracts/CapybaraToken.sol/CapybaraToken.json` from the capybara root. A missing file throws a message that contains `compile first`. The helpers are re-exported from `packages/core/src/actions/index.js`. Core path has no `require("hardhat")`.
