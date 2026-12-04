# Acceptance verification — task-scr-capybara-t01-script-tags-load-order

- **Result:** PASS
- **Date:** 2026-10-12T10:28:20Z

Script order in `capybara-mint-v2.html`: ethers@6.10.0 CDN, then `capybara-mint-config.js`, then `capybara-mint.js` (relative basenames). Head no longer has a separate ethers tag.
