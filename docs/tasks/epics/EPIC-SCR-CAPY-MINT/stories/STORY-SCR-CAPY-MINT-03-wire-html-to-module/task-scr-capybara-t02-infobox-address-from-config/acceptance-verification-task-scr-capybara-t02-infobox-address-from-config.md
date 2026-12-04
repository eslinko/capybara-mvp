# Acceptance verification — task-scr-capybara-t02-infobox-address-from-config

- **Result:** PASS
- **Date:** 2026-10-12T10:28:20Z

HTML info-box is `<code id="contractAddress">` with no address literal. `bindCapyMintPage` sets `textContent` from `CapyMintConfig.CAPY_TOKEN_ADDRESS`. Browser read: `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a`.
