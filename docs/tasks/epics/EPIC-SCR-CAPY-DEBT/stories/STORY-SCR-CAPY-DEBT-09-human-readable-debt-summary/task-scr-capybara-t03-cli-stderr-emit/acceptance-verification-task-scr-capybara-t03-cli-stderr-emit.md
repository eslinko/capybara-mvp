# Acceptance verification — task-scr-capybara-t03-cli-stderr-emit

- **Result:** PASS
- **Date:** 2026-11-09T13:52:34Z

`cli/capybara.js` still writes one `JSON.stringify(result)` line to stdout for `summary` and `show`, then `process.stderr.write` of the human block. A `create` result writes neither. Logger is not retargeted.
