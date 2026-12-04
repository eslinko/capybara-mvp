# Acceptance verification — task-scr-capybara-t01-path-resolver

- **Result:** PASS
- **Date:** 2026-11-10T12:34:55Z

`getChildAdvancePath` in `packages/core/src/advance/advancePath.js` puts `gfl_reality` outside `mock/` and every other mode under `mock/`. Different child or pool values yield different files.
